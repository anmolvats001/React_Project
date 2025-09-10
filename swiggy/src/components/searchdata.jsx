import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SearchCardDet from "./searchcarddet";
import { Coordinate } from "../context/context";
import SearchRes from "./searchres";
import Shrimmer from "./shrimmer";
import BoxLoader from "./boxloader";

function SearchData(){
     let par= useParams();
     let[data,setdata]=useState([]);
     let [filtered,setfiltered]=useState([]);
     let [name,setname]=useState("Dishes");
     let [check ,setcheck]=useState(-1);
     let { coordinate}=useContext(Coordinate)
     let data1=[{name:"Rating 4.0+"},{name:"offers"},{name:"Rs 300-600"},{name:"Less than 300"}]
    async function search(x) {
        let dt=await fetch(`https://www.swiggy.com/dapi/restaurants/search/v3?lat=${coordinate.lat}&lng=${coordinate.lng}&str=${x}&trackingId=ba2bf727-a222-2e13-2014-b17b87a3cba9&submitAction=ENTER&queryUniqueId=025d78f3-6cae-086b-cee5-378c8bd6671f`)
        let json=await dt.json();
        let o=json?.data?.cards[1]?.groupedCard?.cardGroupMap?.DISH?.cards;
        if(o){
            let f=o.filter((e)=>e?.card?.card?.info);
            setdata(f);
            setfiltered(f);
        }
        console.log(data)
    }
    async function rest(x) {
        let dt=await fetch(`https://www.swiggy.com/dapi/restaurants/search/v3?lat=${coordinate.lat}&lng=${coordinate.lng}&str=${x}&trackingId=undefined&submitAction=ENTER&queryUniqueId=025d78f3-6cae-086b-cee5-378c8bd6671f&selectedPLTab=RESTAURANT`);
        let json=await dt.json();
        setdata(json?.data?.cards[0]?.groupedCard?.cardGroupMap?.RESTAURANT?.cards);
        console.log(data)
    }
     function handlevisibility(){
            setcheck(-1);
           name=="Dishes"? search(par.name):rest(par.name)
    }
     function handler(i,name){
        let x= data.filter((e)=>{
            switch(name){
                case "Rating 4.0+":return Number(e.card.card.info.ratings.aggregatedRating.rating)>4
                case "offers": return e
                case "Rs 300-600":return (e.card.card.info.price/100) >=300 && (e.card.card.info.price/100) <=600
                case "Less than 300":return e.card.card.info.price/100<=300
                default: return true
            }
        })
        setfiltered(x);
        setcheck(i);
      }
  function toogle(val){
    (val=="Dishes")?search(par.name):rest(par.name);
    setname(val);
  }
    useEffect(()=>{
        (name=="Dishes")?search(par.name):rest(par.name);
    },[name])
    return(
        <div className="p flex justify-center h-fit">
           {
            (data.length!=0? <div className="w-[60%]">
                <div className="bg-white fixed">
                <div className="flex items-center border-[1px] border-gray-400 px-3">
                    <Link to={"/search"}>
                    <i className="fi fi-br-angle-left"></i>
                    <input className=" w-[800px] py-3 focus:outline-0 px-3 text-lg bold capitalize" placeholder="Search for restaurants and food" defaultValue={par.name} type="text"/>
                    <i className="fi fi-sr-cross justify-self-end-safe"></i>
                    </Link>
                </div>
                <div className="flex mt-4 gap-3">
                    <button className={"border-[1px] border-gray-400 font-extrabold px-2 py-1 rounded-3xl "+(name=="Dishes"?"bg-gray-700 text-white":"")} onClick={()=>toogle("Dishes")}>Dishes</button>
                    <button className={"border-[1px] border-gray-400 font-extrabold px-2 py-1 rounded-3xl "+(name=="Restaurant"?"bg-gray-700 text-white":"")} onClick={()=>toogle("Restaurant")}>Restaurant</button>
                </div>
                {name=="Dishes"&&
                 <div className="flex w-[100%] gap-3 mt-10">{data1.map((e,i)=>{return <div className={"flex border-2  gap-2 border-gray-400 rounded-lg px-1.5 "+(check===i?"bg-red-400/10 border-red-400":"bg-white")}><button onClick={()=>{handler(i,e.name)}} className={"text-sm "}>{e.name}</button>{(check==i?<i onClick={handlevisibility} className="fi fi-rs-cross-small"></i>:"")}</div> })}
             </div>}
                </div>
                {name=="Dishes"&&<div className={"mt-52 flex flex-wrap  " + (filtered.length?"bg-gray-200":"bg-white")}>

                    {filtered.length!=0&&filtered.map((e,i)=>(
                        <div><SearchCardDet  i={i} e={e.card.card}/></div>
                    ))}
                    {filtered.length==0&& (
                        <div className="flex justify-center w-[100%]"><img className="w-[500px]" src="https://shivnaresh.in/frontend_assets/images/productNotFoundCategory.png" alt="" /></div>
                    )}
                </div>}
                {name=="Restaurant"&&(
                   <div className={"mt-36 flex flex-wrap bg-gray-200 "}>
                        {data.map((e)=>(
                            <div><SearchRes e={e}/></div>
                        ))}
                    </div>
                )}
            </div>:<BoxLoader/>)
           }
        </div>
    )
}
export default SearchData;