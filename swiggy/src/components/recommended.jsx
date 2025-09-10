import { useRef, useState } from "react";
import CardDet from "./carddet";
import Foodmenu from "./Foodmenu";

function Recommended({ground,name}){
    let arr= ground.filter((e)=>e?.card?.card?.itemCards ||e?.card?.card?.categories)
    // console.log(arr);
    
    return (
        <div className="w-[100%] mt-3">
            {arr.map((data ,index)=>(
                <Foodmenu data={data} name={name} index={index}/>
            ))}
        </div>
    )
}
export default Recommended;