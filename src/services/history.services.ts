import type { Conversion } from "../types/conversion"
import { api } from "./api"
export async function getConversionHistory():Promise<Conversion[]>{
  const response = await api.get<Conversion[]>('api/conversion')
  return response.data
}
