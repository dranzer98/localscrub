import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

/** Builds an in-memory sample bank-statement PDF with hidden author metadata for demos. */
export async function createSamplePdf(): Promise<File> {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)

  const page = doc.addPage([612, 792])
  page.drawText('First Harbor Bank Statement', {
    x: 50,
    y: 740,
    size: 20,
    font: bold,
    color: rgb(0.08, 0.1, 0.18),
  })
  page.drawText('Sample document for LocalScrub demos; not a real account.', {
    x: 50,
    y: 715,
    size: 10,
    font,
    color: rgb(0.4, 0.45, 0.5),
  })

  const lines = [
    'Account holder: Jordan Avery',
    'SSN: 123-45-6789',
    'Card on file: 4111 1111 1111 1111',
    'Email: jordan.avery@example.com',
    'Phone: (415) 555-0134',
    'Account number: 441712345678',
    'Routing: 021000021',
    'Statement period: Oct 1 to Oct 31, 2026',
    'Ending balance: $12,480.22',
    'Home address: 1847 Maple Court, Apt 4B',
  ]
  lines.forEach((text, i) => {
    page.drawText(text, {
      x: 50,
      y: 660 - i * 28,
      size: 14,
      font,
      color: rgb(0, 0, 0),
    })
  })

  for (let k = 0; k < 10; k++) {
    page.drawText('Filler line describing ordinary household transactions for demo purposes.', {
      x: 50,
      y: 400 - k * 22,
      size: 11,
      font,
      color: rgb(0.35, 0.35, 0.4),
    })
  }

  doc.setTitle('Statement Oct 2026 - Jordan Avery')
  doc.setAuthor('Jordan Avery')
  doc.setSubject('Private bank statement sample')
  doc.setKeywords(['jordan.avery@example.com', 'account 4417', 'demo'])
  doc.setCreator('Microsoft Word for Microsoft 365')
  doc.setProducer('Acrobat Distiller 23.0 (Windows)')
  doc.setCreationDate(new Date('2025-03-14T09:26:53Z'))
  doc.setModificationDate(new Date('2026-11-02T18:04:11Z'))

  const bytes = await doc.save()
  const copy = new Uint8Array(bytes)
  return new File([copy], 'sample-bank-statement.pdf', { type: 'application/pdf' })
}
