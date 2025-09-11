import React from 'react'

export default function Award() {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6"
      
    >
      {/* Card 1 */}
      <div className="bg-[#004d40] text-[#d6f04c] rounded-xl flex flex-col justify-between p-8 min-h-[250px]">
        <div className="flex justify-center items-center flex-1">
          <h1 className="text-6xl font-bold">ochi</h1>
        </div>
        <div className="flex justify-start">
          <span className="border border-[#d6f04c] text-sm rounded-full px-4 py-1">
            ©2019–2025
          </span>
        </div>
      </div>

      {/* Card 2 */}
      <div className="bg-[#1c1c1c] text-white rounded-xl flex flex-col justify-between p-8 min-h-[250px]">
        <div className="flex flex-col justify-center items-center flex-1">
          <h2 className="text-5xl font-bold">Clutch</h2>
          <div className="flex mt-2 gap-1 text-[#d6f04c]">
            {Array(5)
              .fill("⭐")
              .map((star, idx) => (
                <span key={idx}>{star}</span>
              ))}
          </div>
        </div>
        <div className="flex justify-start">
          <span className="border border-gray-400 text-sm rounded-full px-4 py-1">
            RATING 5.0 ON CLUTCH
          </span>
        </div>
      </div>

      {/* Card 3 */}
      <div className="bg-[#1c1c1c] text-white rounded-xl flex flex-col justify-between p-8 min-h-[250px]">
        <div className="flex justify-center items-center flex-1">
          <img
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt="Seal"
            className="w-24 h-24 object-contain cursor-pointer"
          />
        </div>
        <div className="flex justify-start">
          <span className="border border-gray-400 text-sm rounded-full px-4 py-1 cursor-pointer ">
            BUSINESS BOOTCAMP ALUMNI
          </span>
        </div>
      </div>
    </div>
  );
}
