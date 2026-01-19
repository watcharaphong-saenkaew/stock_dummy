import z from "zod";

export const stockSchema = z.object({
  symbol: z.string(),
  companyname: z.string(),
  sector: z.string(),
  volume: z.number().nullable(),
  open: z.number().nullable(),
  high: z.number().nullable(),
  low: z.number().nullable(),
  close: z.number().nullable(),
  pricedate: z.string().nullable(),
  prevOpen: z.number().nullable(),
  prevHigh: z.number().nullable(),
  prevLow: z.number().nullable(),
  prevClose: z.number().nullable(),
  prevDate: z.string().nullable(),
});

export const AllStocksResponse = z.array(stockSchema);

export type Stock = z.infer<typeof stockSchema>;
export type StockResponse = z.infer<typeof AllStocksResponse>;