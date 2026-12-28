import { getConversionHistory } from "../services/history.services";

const data = await getConversionHistory()
console.log(data)
