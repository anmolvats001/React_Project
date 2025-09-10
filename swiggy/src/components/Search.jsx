import { useEffect, useState } from "react";
import {useNavigate } from"react-router-dom";
function Search() {
  let [filterddata,setfilterdata] =useState([]);
  let navigation=useNavigate();
  async function fetchapi(x) {
    let dt = await fetch(
      `https://www.swiggy.com/dapi/restaurants/search/suggest?lat=22.8251874&lng=70.84908089999999&str=${x}&trackingId=undefined&includeIMItem=true`
    );
    let json = await dt.json();
    let data=(json);
    console.log(data?.data?.suggestions)
    if(x!=""){
    setfilterdata(data?.data?.suggestions);
  console.log(filterddata)}
    else setfilterdata([])
  }
  function handler(val){
    console.log(val.target.value);
    fetchapi(val.target.value);
  }
  function navigatetootherpage(){
    navigation(`/search/${filterddata[0]?.text}`)
  }
  return (
    <div className="flex w-[100%] justify-center">
        <div className=" w-[60%] p">
            <input className="border-[1px] w-[100%] mt-8 py-3 border-gray-400 focus:outline-0 px-3 text-lg bold capitalize" placeholder="Search for restaurants and food" type="text" onChange={handler} />
            <div className="mt-14">{filterddata && filterddata.map((e)=>(
              <div onClick={navigatetootherpage} className="flex items-center gap-4 my-5 hover:bg-gray-100">
                <img  className="w-[70px]" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/"+`${e?.cloudinaryId}`} alt="" />
                <div>
                  <h1>{e?.text}</h1>
                  <h1 className="text-sm text-gray-500">{e?.type}</h1>
                </div>
                 
              </div>   
            ))}</div>
        </div>
    </div>
  )
}

export default Search;
