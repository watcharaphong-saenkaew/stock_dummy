import { ChessQueen, Icon, CircleUserRound } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="mx-auto container bg-white px-15 rounded-b-4xl flex justify-between sticky">
      {/* Logo / App name */}
      <div className="w-full">
        <div className="flex">
          <Link href="/" className="text-lg font-bold">
            <div className="text-2xl font-bold p-2.5">
              <h1 className="text-2xl font-semibold bg-linear-to-r from-[#3B82F6] to-[#6B5CF6] bg-clip-text text-transparent">
                STOCK
              </h1>
              <h1 className="text-2xl font-semibold bg-linear-to-r from-[#3B82F6] to-[#6B5CF6] bg-clip-text text-transparent">
                ANALYZER
              </h1>
            </div>
          </Link>
          <div className="mt-4 px-4 gap-8 flex w-full h-11.25">
            <div className="flex border w-8/10 border-[#3B82F6] rounded-[24px] items-center bg-[#6868680D]">
              <img src="icons/Rounded_Magnifer.svg" className="ml-4 w-6 h-6" />
              <input
                type="text"
                className="rounded-[24px] border-none outline-none w-full pl-4"
                placeholder="Search Stock..."
              />
            </div>
            <div className="flex gap-6 items-center">
              <button className="text-white px-3 py-2 border flex bg-[#3B82F6] items-center justify-center gap-2 rounded-xl">
                <span>Upgrade Now</span>
                <img src="icons/Crown.svg" />
              </button>
              <div>
                <button className="flex h-full items-center justify-center">
                  <img
                    src="icons/User_Avatar.svg"
                    className="w-8.75 h-8.75 mt-[3.5px] ml-[3.5px]"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full  gap-20 justify-center">
          <Link
            href={"/market"}
            className="mt-4 inline-block text-blue-600 underline"
          >
            <button className="relative text-black after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-0 after:bg-linear-to-r after:from-[#3B82F6] after:to-[#6B5CF6] after:transition-all hover:after:w-full after:duration-750">
              Market
            </button>
          </Link>
          <Link
            href={"/watchlist"}
            className="mt-4 inline-block text-blue-600 underline"
          >
            <button className="relative text-black after:content-[''] after:absolute after:left-0 after:-bottom-1  after:h-0.75 after:w-0 after:bg-linear-to-r after:from-[#3B82F6] after:to-[#6B5CF6] after:transition-all hover:after:w-full after:duration-750">
              Watchlist
            </button>
          </Link>
          <Link
            href={"/news"}
            className="mt-4 inline-block text-blue-600 underline"
          >
            <button className="relative text-black after:content-[''] after:absolute after:left-0 after:-bottom-1  after:h-0.75 after:w-0 after:bg-linear-to-r after:from-[#3B82F6] after:to-[#6B5CF6] after:transition-all hover:after:w-full after:duration-750">
              News
            </button>
          </Link>
          <Link
            href={"/simulator"}
            className="mt-4 inline-block text-blue-600 underline"
          >
            <button className="relative text-black after:content-[''] after:absolute after:left-0 after:-bottom-1  after:h-0.75 after:w-0 after:bg-linear-to-r after:from-[#3B82F6] after:to-[#6B5CF6] after:transition-all hover:after:w-full after:duration-750">
              Simulator
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
