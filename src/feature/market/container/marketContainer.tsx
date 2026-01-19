"use client";
import { useMemo, useState } from "react";
import AllStock from "../component/allStock";
import SearchAllStock from "../component/searchAllStock";
import useStock from "../hooks/useStock";
import TableStock from "../component/tableStock";

export default function MarketContainer() {
  const { data: queryData, isLoading, isError } = useStock();

  // console.log(queryData);

  return (
    <>
      <main className="container grid bg-[#F5F8FD] mx-auto mb-16">
        <AllStock />
        <SearchAllStock />
        <TableStock
          queryData={queryData ?? []}
          isLoading={isLoading}
          isError={isError}
        />
      </main>
    </>
  );
}
