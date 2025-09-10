import { useRef, useState } from "react";
import Control from "./slidercontrol";
function Whaton({data}){
    let divref=useRef();
    return(
        <div className="w-full mt-5">
            <div className="w-[80%] justify-self-center">
            <Control divref={divref} name="What's on your mind?"/>
            <div ref={divref} className="flex overflow-x-auto hide">
            { 
                data?.map((e,i)=>{
                   return <img className="w-[120px]" key={i} src={'https://media-assets.swiggy.com/swiggy/image/upload/'+`${e.imageId}`} alt="" />
                })
            }
            </div>
            <hr className=" text-gray-300 mt-8"/>
            </div>
        </div>)
        }
export default Whaton;
//https://www.swiggy.com/dapi/restaurants/search/v3?lat=22.8251874&lng=70.84908089999999&str=Rajma%20Gravy&trackingId=46361a61-5801-b914-d5e1-19033ae82de7&submitAction=ENTER&queryUniqueId=438dceef-17f3-2f9f-81ad-b29184cf3243
//https://www.swiggy.com/dapi/restaurants/search/v3?lat=22.8251874&lng=70.84908089999999&str=Rajma%20Gravy&trackingId=undefined&submitAction=ENTER&queryUniqueId=438dceef-17f3-2f9f-81ad-b29184cf3243&selectedPLTab=RESTAURANT