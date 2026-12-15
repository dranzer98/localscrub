import {
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Loader2,
  RotateCw,
  SquareDashedMousePointer,
  Trash2,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { displaySize } from '../engine/geometry'
import type { PageItem, SourceFile } from '../types/pdf'

interface PageGridProps {
  pages: PageItem[]
  files: SourceFile[]
  thumbnails: Record<string, string>
  onOpen: (index: number) => void
  onMove: (from: number, to: number) => void
  onRotate: (pageId: string) => void
  onDelete: (pageId: string) => void
}

const FILE_ACCENTS = [
  'bg-sky-100 text-sky-800',
  'bg-violet-100 text-violet-800',
  'bg-amber-100 text-amber-800',
  'bg-rose-100 text-rose-800',
  'bg-teal-100 text-teal-800',
]

export function PageGrid({ pages, files, thumbnails, onOpen, onMove, onRotate, onDelete }: PageGridProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [overIndex, setOverIndex] = useState<number | null>(null)
  const fileIndex = new Map(files.map((f, i) => [f.id, i]))
  const multiFile = files.length > 1

  if (pages.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <p className="font-medium text-slate-900">All pages were removed</p>
        <p className="mt-1 text-sm text-slate-500">Add another PDF above, or start over to begin a new packet.</p>
      </div>
    )
  }

  return (
    <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {pages.map((page, index) => {
        const size = displaySize(page)
        const thumb = thumbnails[page.id]
        const fIndex = fileIndex.get(page.fileId) ?? 0
        const isOver = overIndex === index && dragIndex !== null && dragIndex !== index
        const file = files[fIndex]

        return (
          <li
            key={page.id}
            draggable
            onDragStart={(e) => {
              setDragIndex(index)
              e.dataTransfer.effectAllowed = 'move'
              e.dataTransfer.setData('text/plain', String(index))
            }}
            onDragOver={(e) => {
              if (dragIndex === null) return
              e.preventDefault()
              e.dataTransfer.dropEffect = 'move'
              setOverIndex(index)
            }}
            onDrop={(e) => {
              e.preventDefault()
              e.stopPropagation()
              if (dragIndex !== null && dragIndex !== index) onMove(dragIndex, index)
              setDragIndex(null)
              setOverIndex(null)
            }}
            onDragEnd={() => {
              setDragIndex(null)
              setOverIndex(null)
            }}
            className={`group flex flex-col rounded-xl border bg-white p-2 shadow-sm transition ${
              isOver ? 'border-emerald-500 ring-2 ring-emerald-500/30' : 'border-slate-200 hover:border-slate-300 hover:shadow'
            } ${dragIndex === index ? 'opacity-40' : ''}`}
          >
            <div className="mb-2 flex items-center justify-between gap-1 px-0.5">
              <span className="flex min-w-0 items-center gap-1 text-xs font-semibold text-slate-700">
                <GripVertical className="size-3.5 shrink-0 cursor-grab text-slate-400" aria-hidden="true" />
                Page {index + 1}
              </span>
              {multiFile && (
                <span
                  className={`truncate rounded px-1.5 py-0.5 text-[10px] font-medium ${FILE_ACCENTS[fIndex % FILE_ACCENTS.length]}`}
                  title={`${file?.name} — page ${page.sourceIndex + 1}`}
                >
                  File {fIndex + 1} · p{page.sourceIndex + 1}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpen(index)}
              className="relative w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 focus-visible:outline-emerald-500"
              style={{ aspectRatio: `${size.width} / ${size.height}` }}
              aria-label={`Open page ${index + 1} in the redaction workspace`}
            >
              {thumb ? (
                <img src={thumb} alt="" draggable={false} className="absolute inset-0 size-full object-fill" />
              ) : (
                <span className="absolute inset-0 grid place-items-center">
                  <Loader2 className="size-5 animate-spin text-slate-400" />
                </span>
              )}
              {page.redactions.map((box) => (
                <span
                  key={box.id}
                  className="absolute bg-black"
                  style={{
                    left: `${box.x * 100}%`,
                    top: `${box.y * 100}%`,
                    width: `${box.width * 100}%`,
                    height: `${box.height * 100}%`,
                  }}
                />
              ))}
              <span className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-slate-900/70 via-slate-900/0 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                <span className="mb-2 inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-medium text-slate-900 shadow">
                  <SquareDashedMousePointer className="size-3.5" /> Redact
                </span>
              </span>
              {page.redactions.length > 0 && (
                <span className="absolute right-1.5 top-1.5 rounded-md bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-white shadow">
                  {page.redactions.length} redaction{page.redactions.length > 1 ? 's' : ''}
                </span>
              )}
            </button>

            <div className="mt-2 flex items-center justify-between">
              <div className="flex">
                <IconButton
                  label={`Move page ${index + 1} left`}
                  disabled={index === 0}
                  onClick={() => onMove(index, index - 1)}
                >
                  <ChevronLeft className="size-4" />
                </IconButton>
                <IconButton
                  label={`Move page ${index + 1} right`}
                  disabled={index === pages.length - 1}
                  onClick={() => onMove(index, index + 1)}
                >
                  <ChevronRight className="size-4" />
                </IconButton>
              </div>
              <div className="flex">
                <IconButton label={`Rotate page ${index + 1} 90° clockwise`} onClick={() => onRotate(page.id)}>
                  <RotateCw className="size-4" />
                </IconButton>
                <IconButton label={`Delete page ${index + 1}`} onClick={() => onDelete(page.id)} danger>
                  <Trash2 className="size-4" />
                </IconButton>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function IconButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  danger?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`grid size-8 place-items-center rounded-md text-slate-500 transition disabled:pointer-events-none disabled:opacity-30 ${
        danger ? 'hover:bg-rose-50 hover:text-rose-600' : 'hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {children}
    </button>
  )
}
