function Menu({menu}){
    return <div className="w-full h-[140px]  bg-gradient-to-t from-slate-300/80 rounded-3xl flex justify-center mt-4">
    <div className="bg-white w-[95%] h-[120px] rounded-3xl p-4 border-[1px] border-gray-300">
      <div className="flex gap-1">
        <i className="fi fi-sr-circle-star text-green-600"></i>
        <h2>{menu?.avgRatingString}</h2>
        <h1 className="font-bold">({menu?.totalRatingsString})</h1>
        <h1 className="ml-2 font-bold">{menu?.costForTwoMessage}</h1>
      </div>
      <div className="mt-0.5">
        <h1 className="text-orange-600 text-sm underline">
          {menu?.cuisines?.join(",")}
        </h1>
      </div>
      <div className="mt-2.5 flex gap-2 items-start">
        <div className="flex flex-col w-[7px] items-center mt-1">
          <div className="w-[7px] h-[7px] rounded-full bg-gray-500"></div>
          <div className="w-[1.5px] h-[18px] bg-gray-500"></div>
          <div className="w-[7px] h-[7px] rounded-full bg-gray-500"></div>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="text-xs  flex gap-3">
            <p className="font-bold">Outlet</p>
            <p className="text-gray-400 ">{menu?.locality}</p>
          </div>
          <div className="text-xs font-bold">
            <p>
              {menu?.sla?.slaString}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
}
export default Menu