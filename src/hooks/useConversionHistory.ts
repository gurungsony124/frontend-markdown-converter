import { useQuery } from "@tanstack/react-query";
import { getConversionHistory } from "../services/history.services";

export function useConversionHistory(){
  return useQuery({
     queryKey:['conversion-history'],
    queryFn:getConversionHistory,
  })
}
