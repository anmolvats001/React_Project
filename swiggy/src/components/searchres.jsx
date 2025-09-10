import { Link } from "react-router-dom";

function SearchRes({e}){
    console.log(e)
    return(
        <Link to={`/area/restaurant-rest${e?.card?.card?.ctaWithParams?.params?.restaurant_id}`}>
        <div className="w-[399px] h-[180px] bg-white m-3 p-5 flex gap-3">
            <img className="h-[110px] object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/"+e.card.card.info.cloudinaryImageId} alt="" />
            <div className="flex flex-col justify-center">
                <h1 className="text-[15px] font-bold">{e.card.card.info.name}</h1>
                <div className="flex gap-2.5 mt-2.5"><i className="fi fi-ss-star text-gray-500"></i>
                <h2 className="text-sm font-semibold text-gray-500">{e.card.card.info.avgRating}</h2>
                <h2 className="text-sm font-semibold text-gray-500">{e?.card?.card?.info?.sla?.slaString}</h2>
                <h2 className="text-sm font-semibold text-gray-500">{e.card.card.info.costForTwoMessage}</h2>
                </div>
                <div className="line-clamp-1 w-[250px]">{e?.card?.card?.info?.cuisines?.map((e)=>(<sapn>{e}_</sapn>))}</div>
            </div>
            
        </div>
        </Link>
    )
}
export default SearchRes; 