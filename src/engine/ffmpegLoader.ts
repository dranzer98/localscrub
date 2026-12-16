import type { FFmpeg } from '@ffmpeg/ffmpeg'

let ffmpegPromise: Promise<FFmpeg> | null = null

/**
 * Pin the core build that matches @ffmpeg/ffmpeg 0.12.x.
 * The WASM (~31 MB) cannot ship in Cloudflare Workers assets (25 MiB cap),
 * so it is fetched from jsDelivr only when /compress-video runs. Your video
 * file still never leaves the browser.
 */
const FFMPEG_CORE_BASE =
  'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm'

/**
 * Lazily loads ffmpeg.wasm. Safe to call multiple times; returns the same
 * instance after the first successful load.
 */
export function loadFfmpeg(onLog?: (message: string) => void): Promise<FFmpeg> {
  if (!ffmpegPromise) {
    ffmpegPromise = (async () => {
      const [{ FFmpeg }, { toBlobURL }] = await Promise.all([
        import('@ffmpeg/ffmpeg'),
        import('@ffmpeg/util'),
      ])

      const ffmpeg = new FFmpeg()
      if (onLog) {
        ffmpeg.on('log', ({ message }) => onLog(message))
      }
      await ffmpeg.load({
        coreURL: await toBlobURL(`${FFMPEG_CORE_BASE}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${FFMPEG_CORE_BASE}/ffmpeg-core.wasm`, 'application/wasm'),
      })
      return ffmpeg
    })().catch((error) => {
      ffmpegPromise = null
      throw error
    })
  }
  return ffmpegPromise
}

export async function compressVideoFile(options: {
  file: File
  /** Target max size in bytes (soft; CRF adjusted). */
  targetBytes: number
  onProgress?: (ratio: number, label: string) => void
  onLog?: (message: string) => void
}): Promise<{ bytes: Uint8Array; fileName: string; mime: string }> {
  const { file, targetBytes, onProgress, onLog } = options
  const ffmpeg = await loadFfmpeg(onLog)
  const { fetchFile } = await import('@ffmpeg/util')

  const inputName = 'input' + extOf(file.name)
  const outputName = 'output.mp4'

  onProgress?.(0.05, 'Loading video into the local encoder…')
  await ffmpeg.writeFile(inputName, await fetchFile(file))

  // Rough CRF from size ratio: smaller targets get higher CRF (more compression).
  const ratio = Math.min(1, targetBytes / Math.max(file.size, 1))
  const crf = ratio > 0.7 ? 23 : ratio > 0.4 ? 28 : ratio > 0.2 ? 32 : 36
  const scale =
    ratio > 0.5
      ? 'trunc(iw/2)*2:trunc(ih/2)*2'
      : ratio > 0.25
        ? 'trunc(iw*0.75/2)*2:trunc(ih*0.75/2)*2'
        : 'trunc(iw*0.5/2)*2:trunc(ih*0.5/2)*2'

  ffmpeg.on('progress', ({ progress }) => {
    onProgress?.(Math.min(0.95, 0.1 + progress * 0.85), 'Encoding locally…')
  })

  onProgress?.(0.1, `Encoding with CRF ${crf}…`)
  await ffmpeg.exec([
    '-i',
    inputName,
    '-vf',
    `scale=${scale}`,
    '-c:v',
    'libx264',
    '-preset',
    'fast',
    '-crf',
    String(crf),
    '-c:a',
    'aac',
    '-b:a',
    '96k',
    '-movflags',
    '+faststart',
    outputName,
  ])

  const data = await ffmpeg.readFile(outputName)
  await ffmpeg.deleteFile(inputName).catch(() => undefined)
  await ffmpeg.deleteFile(outputName).catch(() => undefined)

  const bytes = data instanceof Uint8Array ? data : new TextEncoder().encode(String(data))
  onProgress?.(1, 'Done')
  const stem = file.name.replace(/\.[^.]+$/, '') || 'video'
  return {
    bytes: bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes),
    fileName: `${stem}-compressed.mp4`,
    mime: 'video/mp4',
  }
}

function extOf(name: string): string {
  const m = name.match(/\.[a-z0-9]+$/i)
  return m ? m[0].toLowerCase() : '.mp4'
}

/**
 * Strip metadata, trim silence, normalize loudness, and export compact MP3.
 * Reuses the same lazy ffmpeg.wasm instance as /compress-video (CDN core only).
 */
export async function scrubAudioFile(options: {
  file: File
  trimSilence?: boolean
  normalize?: boolean
  onProgress?: (ratio: number, label: string) => void
  onLog?: (message: string) => void
}): Promise<{ bytes: Uint8Array; fileName: string; mime: string }> {
  const { file, trimSilence = true, normalize = true, onProgress, onLog } = options
  const ffmpeg = await loadFfmpeg(onLog)
  const { fetchFile } = await import('@ffmpeg/util')

  const inputName = 'ainput' + extOf(file.name)
  const outputName = 'aoutput.mp3'

  onProgress?.(0.05, 'Loading audio into the local encoder…')
  await ffmpeg.writeFile(inputName, await fetchFile(file))

  const filters: string[] = []
  if (trimSilence) {
    // Trim leading/trailing silence; keep internal pauses mostly intact.
    filters.push(
      'silenceremove=start_periods=1:start_silence=0.25:start_threshold=-40dB:detection=peak',
      'areverse',
      'silenceremove=start_periods=1:start_silence=0.25:start_threshold=-40dB:detection=peak',
      'areverse',
    )
  }
  if (normalize) {
    filters.push('loudnorm=I=-16:TP=-1.5:LRA=11')
  }

  ffmpeg.on('progress', ({ progress }) => {
    onProgress?.(Math.min(0.95, 0.1 + progress * 0.85), 'Cleaning audio locally…')
  })

  onProgress?.(0.1, 'Stripping tags and encoding MP3…')
  const args = ['-i', inputName, '-map_metadata', '-1', '-vn']
  if (filters.length) {
    args.push('-af', filters.join(','))
  }
  args.push('-c:a', 'libmp3lame', '-b:a', '128k', outputName)
  await ffmpeg.exec(args)

  const data = await ffmpeg.readFile(outputName)
  await ffmpeg.deleteFile(inputName).catch(() => undefined)
  await ffmpeg.deleteFile(outputName).catch(() => undefined)

  const bytes = data instanceof Uint8Array ? data : new TextEncoder().encode(String(data))
  onProgress?.(1, 'Done')
  const stem = file.name.replace(/\.[^.]+$/, '') || 'audio'
  return {
    bytes: bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes),
    fileName: `${stem}-scrubbed.mp3`,
    mime: 'audio/mpeg',
  }
}
