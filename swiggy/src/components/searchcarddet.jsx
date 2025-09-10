import { Link } from "react-router-dom";

function SearchCardDet({ e, i }) {
  console.log(e);
  return (
    <Link to={`/area/restaurant-rest${e?.restaurant?.info?.id}`}>
    <div className="w-[399px] bg-white h-[200px] m-4 rounded-2xl p-3 pt-6 pb-4">
      <div className="border-b-2 border-b-gray-300  flex justify-between">
        <div>
          <h1 className="text-sm font-bold">By {e.restaurant.info.name}</h1>
          <h2 className="text-[12px] text-gray-500 mt-1 font-semibold">
            {e.restaurant.info.sla.minDeliveryTime}-
            {e.restaurant.info.sla.maxDeliveryTime} MINS
          </h2>
        </div>
        <i className="fi fi-br-arrow-right"></i>
      </div>
      <div className="mt-2.5 flex justify-between">
        <div>
          {e?.info?.isVeg == 1 ? (
            <img
              className="h-[20px]"
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Veg_symbol.svg/1024px-Veg_symbol.svg.png"
              alt=""
            />
          ) : (
            <img
              className="h-[20px]"
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Non_veg_symbol.svg/2048px-Non_veg_symbol.svg.png"
            />
          )}
          <h1 className="text-xl font-bold mt-2">{e.info.name}</h1>
          <h1 className="font-bold">₹{e.info.price / 100}</h1>
        </div>
        <img
          className="w-[100px] object-cover"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/" +
            `${e.info.imageId}`
          }
          alt=""
        />
      </div>
    </div>
    </Link>
  );
}
export default SearchCardDet;
