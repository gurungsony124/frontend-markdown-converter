export interface Conversion {
  id: string
  filename: string
  original_size: number
  pdfSize: number
  compressed_size: number
  compression_ratio: number
  status: string
  pdfPath: string
  created_at: string
}
