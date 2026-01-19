"use client";
import React, { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllStocks } from "../services/allstocks";


export default function useStock() {
  const { data: queryData, isLoading, isError } = useQuery({
    queryKey: ["all-stocks", "data"],
    queryFn: getAllStocks,
    staleTime: Infinity,
    // throwOnError: true,
  });

  // console.log({ queryData, isLoading, isError });

  return {
    data: queryData,
    isLoading,
    isError
  };
}
