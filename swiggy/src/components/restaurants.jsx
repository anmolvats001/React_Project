import { useRef } from "react";
import Control from "./slidercontrol";
import Allfood from "./allfood";

function Restaurants({data}){
     let divref=useRef();

    return(
        <div className="flex justify-center mt-16 w-full">
        <div className=" w-[80%]">
            <Control divref={divref} name="best food outlets near you"/>
            <div ref={divref} className=" overflow-x-scroll hide mt-7">
                {/* <p>{console.log(data)}</p> */}
                <div  className="flex mt-1  gap-7 w-fit">
                    <Allfood data={data} height={310} width={230} imageht={150}/>
                </div>
            
        </div>
        </div>
        </div>
    )
}
export default Restaurants;