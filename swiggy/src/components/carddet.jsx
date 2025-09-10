import { useContext, useRef, useState } from "react";
import { CartDet, Length } from "../context/context";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setstate2 } from "../reduxfolder/signinslice";

function CardDet({e,i,name}) {
    // console.log(e)
    let [more,setmore]=useState(true);
    let {cartdet,setcartdet}=useContext(CartDet);
    let trimdes= e?.card?.info?.description?.substring(0,120);
    let {setlength}=useContext(Length);
    let desref=useRef(null);
    let [flag,setflag]=useState(true)
    let [isdiff,setisdiff]=useState(true);
    let sign=useSelector((state=>state.signin));
    let dispatch=useDispatch();
    // console.log(e?.card?.info?.description?.length)
    function ismore(){
        if(more)desref.current.textContent=e.card.info.description
        else desref.current.textContent=trimdes+"..."
        setmore(!more)
    }
    function deletecart(){
      setisdiff(!isdiff)
        setcartdet([])
        localStorage.setItem("cartdet",JSON.stringify([]));
        setlength(0)
        // setdata();
        toast.success("Reseted SucessFully");
    }
    function setdata(){
      if(sign.data){
      if((JSON.parse(localStorage.getItem("cartdet"))).length!=0 &&(JSON.parse(localStorage.getItem("cartdet")))[0].resname!=name){
      }
      else{
      if(flag){
      let arr=cartdet;
      e.resname=name;
       arr.push(e);
      setcartdet(arr);
      localStorage.setItem("cartdet",JSON.stringify(cartdet))
      setlength(cartdet.length)
      setflag(!flag);
      toast.success("Item Added Successfully")
    }
      else toast.error("Already In Cart",{icon:'🙌'})
    }
   setisdiff(!isdiff)}
   else{
    toast.error("Please sigin first");
    dispatch(setstate2())
   }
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
        <img className="w-[100%] h-[100%] object-cover "
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            `${e.card.info.imageId}`
          }
          alt=""
        />
        <button className="text-green-700 border-[1px] border-gray-500 p-2 text-xl font-extrabold absolute top-28 bg-white rounded-2xl px-10" onClick={setdata}>
          Add
        </button>
        {!isdiff&&(JSON.parse(localStorage.getItem("cartdet"))).length!=0 &&(JSON.parse(localStorage.getItem("cartdet")))[0].resname!=name && <div className="p-8 fixed z-300 w-[500px] h-[200px] bg-white border-[2px] border-gray-400 text-black bottom-10 left-[28%]">
             <h1 className="font-bold justify-self-start capitalize">Items already in cart</h1>
             <p className="font-medium justify-self-start text-sm mt-3">Your cart contains items from other restaurant. Would you like to reset your cart for adding items from this restaurant?</p>
             <div className="flex justify-between mt-7">
              <button className="border-2 border-green-300 bg-white text-[15px] font-bold w-[40%]" onClick={()=>setisdiff(!isdiff)}>NO</button>
              <button className="border-2 border-green-300 bg-green-300 w-[40%] font-bold text-white text-[15px] p-2" onClick={deletecart}>YES,START AFRESH</button>
             </div>
            </div>}
      </div>
    </div>
    <hr className="text-gray-300" />
  </div>)
}
export default CardDet;
