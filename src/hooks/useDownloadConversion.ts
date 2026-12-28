import { useMutation } from '@tanstack/react-query'
import { downloadConversion } from '../services/history.services'


export function useDownloadConversion() {
  return useMutation({
    mutationFn: downloadConversion,
  })
}
