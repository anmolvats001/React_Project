import { useContext, useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { CartDet, Coordinate, Length } from "../context/context";
import Sign from "./sign";
import { useDispatch, useSelector } from "react-redux";
import { setstate2 } from "../reduxfolder/signinslice";

function Home(){
    let [state,setstate]=useState(false);
    let state2=useSelector((state=>state.signin.toogle));
    let checkval=useSelector((state=>state.signin.data))
    let[apidata,setapidata]=useState([]);
    let [add,setadd]=useState("Delhi");
    let{cartdet,setcartdet}=useContext(CartDet)
    let{coordinate,setcoordinate}=useContext(Coordinate);
    let{length,setlength}=useContext(Length);
    let dispatch=useDispatch();
    // let[length,setlength]=useState(cartdet.length);
    function handler(){
    setstate(!state);
    } 
    function handler2(){
   dispatch(setstate2());
    }   
    async function fetchpi(val) {
        let api= await fetch("https://www.swiggy.com/dapi/misc/place-autocomplete?input="+ (val.target.value ? `${val.target.value}` : "delhi"));
        let res= await api.json();
        setapidata(res.data);
    }
    useEffect(()=>{
        let localdata=JSON.parse(localStorage.getItem("cartdet"))||0;

        setlength(localdata.length)
    },[])
    async function findlanlng(val) {
        let api= await fetch("https://www.swiggy.com/dapi/misc/address-recommend?place_id="+`${val}`);
        let res= await api.json();
        console.log(res);
        setadd(res.data[0].formatted_address.split(" ")[0])
        // console.log(res.data[0].geometry.location.lng);
        setcoordinate({lat:res.data[0].geometry.location.lat,lng:res.data[0].geometry.location.lng,name:`${res.data[0].formatted_address.split(" ")[0]}`})
        handler();
    }
    return(
        <div className="relative">
            <div>
            <div className={"w-full h-full bg-black/50 absolute z-[101] "+(state ?"visible":"invisible")} onClick={handler}></div>
            <div className={"w-[40%] p-10 pl-36 bg-white h-screen absolute z-[102] duration-500 "+(state ?"-left-0 fixed":"-left-[100%]")}>
                 <i className="fi fi-bs-cross block text-black cursor-pointer" onClick={handler}></i>
                 <input type="text" className="outline-none border-[2px] border-gray-200 focus:shadow-xl p-3 text-lg w-[90%] mt-6" onChange={fetchpi}/>
                 <div className="mt-5">
                    {
                        apidata.map((e)=>(
                            <Link to={"/"}>
                            <div className="flex gap-3 items-center border-b-2 border-b-gray-300 p-6" onClick={()=>findlanlng(e.place_id)}>
                                <i className="fi fi-rr-marker text-2xl "></i>
                                <div>
                                    <h1>{e.structured_formatting.main_text}</h1>
                                <h2 className="text-gray-500">{e.structured_formatting.secondary_text}</h2>
                                </div>
                            </div>
                            </Link>
                        ))
                    }
                 </div>
                 </div>
            </div>
            <div>
                <div className={"w-full h-full bg-black/50 absolute z-[101] "+(state2 ?"visible":"invisible")} onClick={handler2}></div>
            <div className={"w-[35%] h-screen z-[102] bg-white duration-500 absolute ease-in-out "+(state2? "right-0 fixed":"-right-[100%]")}>
                <Sign/>
            </div>
            </div>
            
        <div className="w-[100%] shadow-lg h-16 flex justify-center items-center fixed z-[100] bg-white">
            <div className="w-[70%]  h-[80%] flex justify-between">
                <div className="h-[100%] flex justify-center items-center gap-5 w-fit">
                  <Link className="h-[100%]" to={"/"}><img src="https://cdn.iconscout.com/icon/free/png-256/free-swiggy-logo-icon-download-in-svg-png-gif-file-formats--food-delivery-package-pack-logos-icons-1369418.png" className="h-[100%] hover:scale-110 duration-200" alt="" /></Link> 
                  <div className="flex gap-3 cursor-pointer" onClick={handler}>
                    <h1 className="font-semibold border-b-2 text-sm" >other</h1>
                    <h1 className="font-semibold  text-sm text-gray-500 border-b-0 hover:text-amber-600">{coordinate.name}</h1>
                   <i className="fi fi-rr-angle-small-down text-amber-600"></i>
                  </div>
                   </div> 
                <div className=" h-[100%] flex justify-center items-center gap-12  w-fit"> 
                  <div className="flex justify-center items-center gap-1.5"> <i className="fi fi-rr-shopping-bag text-sm mt-1"></i>
                  <h1 className="text-sm font-semibold">Swiggy Corporate</h1>
                  </div>
                  <Link to={"/search"}>
                    <div className="flex justify-center items-center gap-1.5"> <i className="fi fi-rs-search text-sm mt-1"></i>
                  <h1 className="text-sm font-semibold">Search</h1>
                  </div>
                  </Link>
                  <div className="flex justify-center items-center gap-1.5"> <i className="fi fi-rr-badge-percent text-sm mt-1"></i>
                  <h1 className="text-sm font-semibold">Offers</h1>
                  </div>
                  <div className="flex justify-center items-center gap-1.5"> <i className="fi fi-ss-steering-wheel text-sm mt-1"></i>
                  <h1 className="text-sm font-semibold">Help</h1>
                  </div>
                  <div className=" cursor-pointer " onClick={handler2}> 
                    {(!checkval)? <div className="flex justify-center gap-1.5 items-center"><i className="fi fi-rr-user text-sm mt-1 font-bold"></i>
                  <h1 className="text-sm font-semibold">Sign In</h1></div>:
                  <div className="flex justify-center gap-1.5 items-center">
                    <img src={""+checkval.image} className="w-[35px] rounded-full" alt="" />
                     <h1 className="text-sm font-semibold">{checkval.name}</h1>
                  </div>
                  }
                  </div>
                 <Link to={"/cart"}>
                  <div className="flex justify-center items-center gap-1.5"><i className="fi fi-rr-shopping-cart-add text-sm mt-1"></i>
                  <h1 className="text-sm font-semibold">Cart</h1>
                  <p className="text-orange-700 text-[12px] mb-4">{length}</p>
                  </div>
                 </Link>
                </div>
            </div>
        </div>
        <Outlet/>
        </div>
    )
}
export default Home;