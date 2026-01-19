import React from "react";

export default function SearchAllStock() {
  return (
    <div>
      <div className="flex gap-4 items-center border h-14 py-2 rounded-xl bg-[linear-gradient(0deg,rgba(34,34,41,0.12),rgba(34,34,41,0.12)),linear-gradient(0deg,rgba(255,255,255,0.52),rgba(255,255,255,0.52))]">
        <img src="icons/Rounded_Magnifer_BW.svg" className="ml-4 w-6 h-6" />
        <input
          className=" w-full outline-none focus:outline-none focus:ring-0 border-0 bg-transparent"
          type="text"
          placeholder="Search Stocks..."
        />
      </div>
      <div>
      </div>
    </div>
  );
}
