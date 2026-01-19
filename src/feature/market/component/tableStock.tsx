import React from "react";
import { Stock, StockResponse } from "../schemas/allStock";
import { Bookmark } from "lucide-react";

interface Props {
  queryData: Stock[];
  isLoading: boolean;
  isError: boolean;
}

export default function TableStock({ queryData, isLoading, isError }: Props) {
  return (
    <div className="mt-8">
      <table className="w-full bg-white border-separate border-spacing-0 rounded-tl-[18px] rounded-tr-[18px]">
        <thead>
          <tr className="border-2 border-[#E3E3E3] [&>th]:max-w-40 h-15">
            <th className="border-2 border-r-0 border-[#E3E3E3] rounded-tl-[18px] text-[20px] font-medium w-40">
              Logo
            </th>
            <th className="border-y-2 border-[#E3E3E3] text-[20px] font-medium w-40">
              Symbol
            </th>
            <th className="border-y-2 border-[#E3E3E3] text-[20px] font-medium w-40">
              Company
            </th>
            <th className="border-y-2 border-[#E3E3E3] text-[20px] font-medium w-40">
              Price
            </th>
            <th className="border-y-2 border-[#E3E3E3] text-[20px] font-medium w-40">
              %Change
            </th>
            <th className="border-y-2 border-[#E3E3E3] text-[20px] font-medium w-40">
              Volume
            </th>
            <th className="border-y-2 border-[#E3E3E3] text-[20px] font-medium w-40">
              Sector
            </th>
            <th className="border-2 border-l-0 border-[#E3E3E3] rounded-tr-[18px] text-[20px] font-medium w-40"></th>
          </tr>
        </thead>

        <tbody>
          {/* Skeleton state */}
          {isLoading &&
            Array.from({ length: 10 }).map((_, i) => <SkeletonRow key={i} />)}

          {/* Empty state */}
          {!isLoading && queryData.length === 0 && (
            <tr>
              <td colSpan={8} className="py-8 text-center text-gray-400">
                No data available
              </td>
            </tr>
          )}

          {queryData.map((stock) => {
            const percentChange = calculatePercentChange(
              stock.close,
              stock.prevClose
            );
            return (
              <tr
                key={stock.symbol}
                className="text-center justify-center items-center [&>td]:h-15 [&>td]:max-w-40"
              >
                {/* Logo */}
                <td className="border-b-2 border-[#E3E3E3]">
                  <div className="flex justify-center items-center">
                    <img
                      className="w-7.25 h-7.25 p-0.5"
                      src={`https://financialmodelingprep.com/image-stock/${stock.symbol}.png`}
                    />
                  </div>
                </td>
                {/* Symbol */}
                <td className="border-b-2 border-[#E3E3E3] text-[16px] font-bold">
                  {stock.symbol}
                </td>
                {/* Company name */}
                <td className="border-b-2 border-[#E3E3E3] text-[14px] truncate">
                  {stock.companyname}
                </td>
                {/* Price */}
                <td className="border-b-2 border-[#E3E3E3] text-[14px]">
                  {stock.close ? `${Number(stock.close).toFixed(2)} USD` : "-"}
                </td>
                {/* %Change */}
                <td
                  className={`border-b-2 border-[#E3E3E3] text-[14px] font-medium ${percentChangeClass(
                    percentChange
                  )}`}
                >
                    {percentChange !== null && percentChange !== 0 ? (
                        <span className="flex gap-4 justify-center">
                            <span>{percentChange > 0 ? `▲` : `▼`}</span>
                            <span>{Math.abs(percentChange).toFixed(2)}%</span>
                        </span>
                    ) : percentChange === 0 ? (
                        "0.00%"
                    ) : (
                        "-"
                    )}
                </td>
                {/* Volume */}
                <td className="border-b-2 border-[#E3E3E3] text-[14px] tabular-nums">
                  {formatVolume(stock.volume) ?? "-"}
                </td>
                {/* Sector */}
                <td className="border-b-2 border-[#E3E3E3] text-[14px] truncate">
                  {stock.sector}
                </td>
                {/* Bookmark */}
                <td className="border-b-2 border-[#E3E3E3]">
                  <div className="justify-center items-center flex">
                    <Bookmark className="text-[#1C274C]" />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const formatVolume = (value?: string | number | null) => {
  if (value === null || value === undefined) return "-";

  const num = Number(value);
  if (isNaN(num)) return "-";

  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(2)} B`;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(2)} M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(2)} K`;

  return num.toString();
};

const SkeletonRow = () => {
  return (
    <tr className="animate-pulse [&>td]:h-15 [&>td]:max-w-40 text-center">
      {Array.from({ length: 8 }).map((_, i) => (
        <td key={i} className="border-b-2 border-[#E3E3E3]">
          <div className="mx-auto h-4 w-3/4 rounded-full bg-gray-200"></div>
        </td>
      ))}
    </tr>
  );
};

const calculatePercentChange = (
  current?: number | null,
  previous?: number | null
): number | null => {
  if (
    current === null ||
    previous === null ||
    previous === 0 ||
    current === undefined ||
    previous === undefined
  ) {
    return null;
  }

  return ((current - previous) / previous) * 100;
};

const percentChangeClass = (value: number | null) => {
  if (value === null) return "text-gray-400";
  if (value > 0) return "text-green-600";
  if (value < 0) return "text-red-600";
  return "text-gray-500";
};
