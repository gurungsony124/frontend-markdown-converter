import { Typography } from "@mui/material";
import { useConversionHistory } from "../hooks/useConversionHistory";
import ConversionTable from "./Table/ConverstionTable";

export default function ConversionHistory(){
  const {data, isLoading, error} = useConversionHistory();

  if(isLoading){
    <Typography>Loading ......</Typography>
  }
  if(error){
    <Typography>Failed to Load History</Typography>
  }
  console.log(data)
  return(
  <>
      <Typography variant="h6">Conversion History, Data {data?.length}</Typography>
      <ConversionTable data={data ?? []}/>
  </>
   
  )
}
