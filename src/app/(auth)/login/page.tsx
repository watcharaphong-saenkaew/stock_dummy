import Link from "next/link";

export default function Page() {
  return (
    <main>
      <div className=" min-h-screen flex items-center justify-center bg-green-200">
        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
          <div className="flex justify-center mb-8">
            <img
              src="https://ih1.redbubble.net/image.2608103194.0050/bg,f8f8f8-flat,750x,075,f-pad,750x1000,f8f8f8.jpg"
              className="w-16 h-16 rounded-full object-contain border"
            />
          </div>
          <div className="flex justify-center">
            <input
              type="text"
              className="border border-gray-400 rounded-xl p-2 focus:outline-none focus:ring-0 focus:border-gray-600"
              placeholder="Email..."
            />
          </div>
          <div className="flex justify-center mt-4">
            <input
              type="text"
              className="border border-gray-400 rounded-xl p-2 focus:outline-none focus:ring-0 focus:border-gray-600"
              placeholder="Password..."
            />
          </div>
        </div>
      </div>
    </main>
  );
}
