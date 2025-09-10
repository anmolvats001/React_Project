import clsx from 'clsx'
import { Link } from 'react-router-dom'
function Allfood({data ,height,width,imageht}){
  // console.log(data)
return (
    data?.map((e)=>{
        return(
          
          <Link to={`/area/${e.cta.link.split("/")[5]}`}>
          <div className={clsx("relative rounded-2xl overflow-hidden hover:scale-90 ease-in-out duration-500 ")} 
         style={{height:`${height}px`,width:`${width}px`}}>
             <div className="rounded-2xl overflow-hidden">
               <div className="w-[100%] rounded-2xl bg-linear-to-t from-6% from-black  absolute via-transparent via-50% flex items-end pl-1 pb-2.5 pr-2 font-extrabold text-lg text-white"
               style={{height:`${imageht}px`}}>{e?.info?.aggregatedDiscountInfoV3?.header} {e?.info?.aggregatedDiscountInfoV3?.subHeader}</div>
               <img style={{height:`${imageht}px`}} className=" w-[100%]  object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+`${e.info.cloudinaryImageId}`} alt="" />
             </div>
             <div className="flex flex-col gap-1">
                 <h1 className="text-md text-black font-bold p-1 line-clamp-1">{e.info.name}</h1>
                 <div className="flex gap-1">
                 <i className="fi fi-sr-circle-star text-green-600"></i>
                 <h1>{e.info.avgRatingString} </h1>
                 <h1 className="font-bold text-md">{e.info.sla.slaString}</h1>
                 </div>
                 <h1 className="mt-1.5 text-gray-600 text-sm">{e.info.cuisines[0]}</h1>
                 <h1 className="text-gray-500 line-clamp-1 text-sm">{e.info.areaName}</h1>
             </div>
          </div>
          </Link>
        )
     })
)
}
export default Allfood;