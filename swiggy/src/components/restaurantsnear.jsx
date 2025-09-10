import { useContext, useState, } from "react"
import { useDispatch, useSelector } from 'react-redux';
import Allfood from "./allfood"
import { Coordinate } from "../context/context"
import { setfiltervalue } from "../reduxfolder/fiterslice";

function RestaurantsNear({data}){
    let{coordinate}=useContext(Coordinate);
    let filter=useSelector((state=>state.filter));
    let dispatch =useDispatch();
    // console.log(coordinate.name);
    let [check ,setcheck]=useState(-1);
    let data1=[{name:"Rating 4.0+"},{name:"offers"},{name:"Rs 300-600"},{name:"Less than 300"}]
    function handler(i,name){
        setcheck(i);
        dispatch(setfiltervalue(name))
    }
    function handlevisibility(){
       dispatch(setfiltervalue(null));
       setcheck(-1)
    }
    return (
        <div className="w-[80%] justify-self-center">
            <h1 className="capitalize text-2xl font-extrabold">Top restaurant chains in {coordinate.name}</h1>
            <div className="flex w-[100%] gap-3 mt-3.5">{data1.map((e,i)=>{return <div className={"flex border-2  gap-2 border-gray-400 rounded-xl px-1.5 "+(check===i?"bg-gray-400":"bg-white")}><button onClick={()=>{handler(i,e.name)}} className={" "}>{e.name}</button>{(check==i?<i onClick={handlevisibility} className="fi fi-rs-cross-small"></i>:"")}</div> })}
             </div>
            <div className="flex flex-wrap justify-between w-[100%] justify-self-center mt-8">
            <Allfood data={data} height={320} width={280} imageht={200}/>
        </div>
        </div>
        
    )
}
export default RestaurantsNear