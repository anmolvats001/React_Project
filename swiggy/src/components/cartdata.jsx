import { useContext, useEffect, useRef, useState } from "react";
import { CartDet, Length } from "../context/context";

function CartData({e,i}){
    let [more,setmore]=useState(true);
        let {cartdet,setcartdet}=useContext(CartDet);
        let trimdes= e?.card?.info?.description?.substring(0,120);
        let {setlength}=useContext(Length);
        let desref=useRef(null);
        let [flag,setflag]=useState(true)
        // console.log(e?.card?.info?.description?.length)
        function ismore(){
            if(more)desref.current.textContent=e.card.info.description
            else desref.current.textContent=trimdes+"..."
            setmore(!more)
        }
        function deletedata(){
          let arr=cartdet;
          let idx= arr.indexOf(e);
          arr.splice(idx,1)
          setcartdet(arr);
          localStorage.setItem("cartdet",JSON.stringify(arr))
          setlength(cartdet.length)
        }
      return(
      <div>
        
        <div key={i} className="flex justify-between h-[250px] mt-3 ">
          <div className="w-[70%]">
            {e?.card?.info?.isVeg == 1 ? (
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
            <h1 className="font-bold">{e?.card?.info?.name}</h1>
            <h1 className="font-bold mt-0.5">
              <i className="fi fi-br-indian-rupee-sign text-xs "></i>
              {Math.ceil(e?.card?.info?.price / 100)}
            </h1>
            {Object.keys(e?.card?.info?.ratings?.aggregatedRating).length > 0 ? (
              <div className="flex gap-2 mt-3">
                <i className="fi fi-ss-star text-green-700 text-sm"></i>
                <h2 className="text-sm text-green-700">
                  {e?.card?.info?.ratings?.aggregatedRating?.rating}
                </h2>
                <h2 className="text-sm ">
                  ({e?.card?.info?.ratings?.aggregatedRating?.ratingCount})
                </h2>
              </div>
            ) : (
              <></>
            )}
            <div className="w-[100%]">
            { e?.card?.info?.description?.length>120&&<> <span className=" mt-3.5" ref={desref}>{trimdes}...</span> <span><button className="font-bold cursor-pointer " onClick={ismore}>{more ? "more":"less"}</button></span></>}
            {e?.card?.info?.description?.length<=120&& <span className=" mt-3.5">{e.card.info.description}</span>}
            </div>
            
          </div>
          <div className="w-[25%] h-[65%] flex flex-col items-center relative">
            <img className="w-[80%] h-[100%] object-cover "
              src={
                "https://media-assets.swiggy.com/swiggy/image/upload/" +
                `${e.card.info.imageId}`
              }
              alt=""
            />
            <button className="text-green-700 border-[1px] border-gray-500 p-2 text-xl font-extrabold absolute top-28 bg-white rounded-2xl px-10" onClick={deletedata}>
              Remove
            </button>
          </div>
        </div>
        <hr className="text-gray-300" />
      </div>)
    }
    export default CartData