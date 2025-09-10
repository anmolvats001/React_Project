import { useContext, useEffect, useState } from "react";
import Whaton from "./whatsonmind";
import Restaurants from "./restaurants";
import RestaurantsNear from "./restaurantsnear";
import { Coordinate } from "../context/context";
import { Link } from "react-router-dom";
import Image from "./image";
import {useSelector } from 'react-redux';
import Shrimmer from "./shrimmer";
function Body() {
  let [index,setindex]=useState(1);
  let [data, setdata] = useState([]);
  let { coordinate, setcoordinate } = useContext(Coordinate);
  let data2 = Image();
  let filter1= useSelector((state=>state.filter.filtervalue));
  let filtereddata=[];
  async function fetchapi() {
    let x = await fetch(
      `https://www.swiggy.com/dapi/restaurants/list/v5?lat=${coordinate.lat}&lng=${coordinate.lng}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`
    );
    let res = await x.json();
    setdata(res?.data);
    console.log(res);
  }
  function latchange() {
    setcoordinate({ lat: "18.9690247", lng: "72.8205292", name: "Delhi" });
  }
  function indexsetter(){
    data?.cards?.map((e,i)=>{
      if(e?.card?.card.gridElements?.infoWithStyle?.restaurants){setindex(i);console.log(index);return;}
    })
  }
  useEffect(() => {
    fetchapi();
     indexsetter();
  }, [coordinate.lat, coordinate.lng]);
  useEffect(()=>{
    indexsetter();
  },[])
  // console.log(data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants[0]?.info?.costForTwo.split("₹")[1].split(" ").splice(0,1) )
  if(data.communication){
    return (
      <div className="w-screen h-[100%] p flex justify-center items-center">
        <div className="flex flex-col items-center gap-5">
            <img src={""+data2} alt="" />
            <h1 className="border-2 p-3 rounded-3xl text-md capitalize font-bold cursor-pointer" onClick={latchange}>home</h1>
        </div>
      </div>
      
    )
  }
  let o = (Array.isArray(data?.cards) && data.cards.length > 1)?data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants : []
  filtereddata=o?.filter((e)=>{
    switch(filter1){
      case "Rating 4.0+":return e?.info?.avgRating>4
      case "offers":return e
      case "Rs 300-600":return Number(e?.info?.costForTwo.split("₹")[1].split(" ").splice(0,1))>300 && Number(e?.info?.costForTwo.split("₹")[1].split(" ").splice(0,1))<600
      case "Less than 300":return Number(e?.info?.costForTwo.split("₹")[1].split(" ").splice(0,1))<300
      default:return true
    }
  })
  return (
    <div className="p">{
      (data.length!=0 ?(
        <div>
          <Whaton data={data?.cards[0]?.card?.card?.imageGridCards?.info} />
       <Restaurants data={ data?.cards[index].card?.card?.gridElements?.infoWithStyle?.restaurants} />
       <RestaurantsNear data={filter1?filtereddata: data?.cards[index].card?.card?.gridElements?.infoWithStyle?.restaurants } />
        </div>
      
    ):<div><Shrimmer/></div>)
    }</div>
  );
}
export default Body;
