import { api } from './api'

export async function convertMarkdown(file: File) {
  const formData = new FormData()
  console.log(formData)

  formData.append('file', file)

  const response = await api.post('api/convert', formData, {
    responseType: 'blob',
  })

  return response.data
}
