import { useRef } from "react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Control from "./slidercontrol";
import Menu from "./menu";
import Recommended from "./recommended";
import Shrimmer from "./shrimmer";
import BoxLoader from "./boxloader";

function Areafood() {
  let { id } = useParams();
  let arr=id?.split("-");
  let [menu, setmenu] = useState([]);
  let [offers, setoffers] = useState([]);
  let [ground, setground]   = useState([]);
  let [name,setname]=useState("");
  let divref=useRef();
  async function fetchapi() {
    let fetchkaro = await fetch(
      `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=18.9690247&lng=72.8205292&restaurantId=${
        arr[arr.length-1]?.split("rest")[1]
      }&catalog_qa=undefined&submitAction=ENTER`
    );
    let res = await fetchkaro.json();
    setname(res.data.cards[0].card.card.text)
    setmenu(res?.data?.cards[2]?.card?.card?.info);
    setoffers(
      res?.data?.cards[3]?.card?.card?.gridElements?.infoWithStyle?.offers
    );
    setground(res?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards);
  }
  useEffect(() => {
    fetchapi();
  }, []);
  return (
    <div>
      {menu.length!=0?
    <div className="w-full flex justify-center p">
      <div className="w-[800px]">
        <p className="text-gray-700 text-sm">
          <Link to={"/"}>
            <span className="hover:text-black hover:cursor-pointer">Home</span>
          </Link>{" "}
          /
          <span className="hover:text-black hover:cursor-pointer">
            {menu?.city}
          </span>{" "}
          / <span className="text-black">{menu?.name}</span>
        </p>
        <h1 className="font-extrabold text-3xl mt-5">{menu?.name}</h1>
        {/* menu  */}
        <Menu menu={menu}/>
        {/* offers  */}
        <div className="mt-7">
        <Control divref={divref} name={"Deal for you"}/>
        <div ref={divref} className="overflow-scroll hide mt-3.5">
        <div  className="w-fit flex gap-6 shrink-0">
            {
              offers.map((e,i)=>(
                <div key={i} className="w-[360px] h-fit flex  p-2.5 rounded-2xl border-[1px] border-gray-300 items-center gap-2.5">
                  <img src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_96,h_96/"+`${e.info.offerLogo}`} alt="" className="h-[50px]"/>
                  <div><h1 className="font-extrabold text-md tracking-tighter">{e.info.header}</h1>
                  <h1 className="text-sm font-bold text-gray-500">{e.info.description}</h1></div>
                  
                </div>
              ))
            }
          </div>
        </div>
        </div>
        {/* search button  */}
        <div className="flex flex-col items-center w-[100%] mt-9">
          <div className="flex gap-2">
             <i className="fi fi-ss-bullseye-arrow text-gray-600"></i>
             <h1 className="text-sm font-bold tracking-[5px] text-gray-600 uppercase">menu</h1>
             <i className="fi fi-ss-bullseye-arrow text-gray-600"></i>
          </div>
          <div className="w-[100%] h-[50px] bg-gray-200 rounded-2xl flex justify-end items-center mt-2.5">
            <div className="w-[60%] flex justify-between"><h1 className="text-md capitalize font-bold text-gray-600">search for dishes</h1>
            <i className="fi fi-br-search text-gray-500 mr-3"></i></div>
          </div>
        </div>
        {/* recommended */}
          <p>{console.log(ground)}</p>
          <Recommended ground={ground} name={name}/>
      </div>
    </div>:<div className="p"><BoxLoader/></div>}
    </div>
  );
}
export default Areafood;
