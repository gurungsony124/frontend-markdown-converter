import {
  flexRender,
  tableFeatures,
  useTable,
  type ColumnDef,
} from '@tanstack/react-table'

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from '@mui/material'

import type { Conversion } from '../../types/conversion'
import { useDeleteConversion, useDownloadConversion } from '../../hooks/useDownloadConversion'
import { useSnackbar } from '../../hooks/useSnackbar'

interface ConversionTableProps {
  data: Conversion[]
}

export default function ConversionTable({
  data,
}: ConversionTableProps) {
  const { showSnackbar } = useSnackbar()
   const {mutate:downloadPdf} = useDownloadConversion()
   const {mutate:deletePdf} =useDeleteConversion()

   const handleDownload = (
    id: string,
    filename: string
  ) => {
    downloadPdf(id, {
      onSuccess: (blob) => {
        
        const url = URL.createObjectURL(blob)

        const link = document.createElement('a')

        link.href = url

        link.download = filename.replace(
          /\.(md|markdown)$/i,
          '.pdf'
        )

        document.body.appendChild(link)

        link.click()

        link.remove()

        URL.revokeObjectURL(url)
             },

      onError: (error) => {
        console.error('Download failed:', error)
        showSnackbar(
  'Failed to download PDF',
  'error'
)
      },
    })
  }
 const handleDelete = (id: string) => {
  deletePdf(id, {
    onSuccess: () => {
      showSnackbar(
        'Conversion deleted successfully',
        'success'
      )
    },

    onError: () => {
      showSnackbar(
        'Failed to delete conversion',
        'error'
      )
    },
  })
}
const features = tableFeatures({})
const columns: ColumnDef<typeof features,Conversion>[] = [
  {
    accessorKey: 'filename',
    header: 'Filename',
  },

  {
    accessorKey: 'original_size',
    header: 'Original Size',
    cell:(info:any):any=>(
     info.getValue()
    )
  },

  {
    accessorKey: 'pdf_size',
    header: 'PDF Size',
     },

  {
    accessorKey: 'compressed_size',
    header: 'Compressed Size',
      },

  {
    accessorKey: 'compressed_ratio',
    header: 'Compression Ratio',
     },

  {
    accessorKey: 'status',
    header: 'Status',
  },

  {
    accessorKey: 'created_at',
    header: 'Created At',
     cell: ({ getValue }) => {
    const date = new Date(getValue<string>())
    return date.toISOString().split('T')[0]
  },     },
  {
    accessorKey:'Actions',
    header: 'Action',
     cell: ({ row }) => {
    const conversion = row.original

    return (
    <>
      <Button
       onClick={() =>
          handleDownload(
            conversion.id,
            conversion.filename
          )
        }      >
        Download
      </Button>
      <Button onClick={()=> handleDelete(conversion.id)}>
              Delete
      </Button>
      </>
    )
  },
  }
]
  const table = useTable({
    features,
    data,
    columns,
  })

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableCell key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>

        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getAllCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
