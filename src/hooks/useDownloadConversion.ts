import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteConversion, downloadConversion } from '../services/history.services'


export function useDownloadConversion() {
  return useMutation({
    mutationFn: downloadConversion,
  })
}

export function useDeleteConversion(){
  const queryClient = useQueryClient()
  return useMutation({ 
    mutationFn: deleteConversion,
    onSuccess: () => {
    queryClient.invalidateQueries({
    queryKey: ['conversion-history'],
  })
}
  })
}
