import type { Conversion } from "../types/conversion"
import { api } from "./api"
export async function getConversionHistory():Promise<Conversion[]>{
  const response = await api.get<Conversion[]>('api/conversion')
  return response.data
}

export async function downloadConversion(id:string) {
  const response = await api.get(`api/conversion-download/${id}`,{
    responseType:'blob'
  })
  return response.data
}
