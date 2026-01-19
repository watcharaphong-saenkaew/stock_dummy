import http from "@/shared/lib/api/http";
import { AllStocksResponse } from "../schemas/allStock";

export async function getAllStocks() {
   const res = await http.get("/market-page/all-stocks");

   // console.log(res.data);
   
   return AllStocksResponse.parse(res.data);
}