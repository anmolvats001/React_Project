import { useRef, useState } from "react";
import CardDet from "./carddet";


function Foodmenu({data,index,name}){
    let [toggleindex,setIndex]=useState(0);
    let[toggleindex2,setIndex2]=useState(null);
    let [val,setval]=useState("fi-rs-angle-small-down")
    let iref=useRef(null);
    function togglediv(index){
        console.log(index)
        if(toggleindex===index){
            setval("fi-rs-angle-small-down");
            setIndex(null);
            setIndex2(null);
            console.log(iref.current)
        }
        else{
            setIndex(index);
            // iref.current.classList.remove("fi-rs-angle-small-down");
            setval("fi-rs-angle-small-up");
        }
    }
    function togglediv2(i){
        if(toggleindex2==i){
            setIndex2(null);
        }
        else setIndex2(i);
    }
    return (
        data.card.card.itemCards ?
                (<div className="mt-9">
                    <div className="flex justify-between cursor-pointer"onClick={()=>togglediv(index)}>
                    <h1 className="font-extrabold text-2xl capitalize mb-4">{data?.card?.card?.title} ({data?.card?.card?.itemCards.length})</h1>
                    <i className={" font-extrabold text-2xl fi "+`${val}`} ref={iref}></i>
                    </div>
                    {toggleindex===index ?
                      data?.card?.card?.itemCards.map((data,i)=>(
                        <CardDet name={name} e={data} i={i}/>
                    )):<></>
                    }
                </div>): 

                (<div className="mt-9">
                    <div className="flex justify-between cursor-pointer"onClick={()=>togglediv(index)}>
                    <h1 className="font-extrabold text-2xl capitalize mb-4">{data?.card?.card?.title} ({data?.card?.card?.categories.length})</h1>
                    <i className={" font-extrabold text-2xl fi "+`${val}`} ref={iref}></i>
                    </div>
                    {toggleindex===index ?
                      data?.card?.card?.categories.map((data2,idx)=>(
                        <>
                        <div className="flex justify-between cursor-pointer w-[95%] justify-self-center"onClick={()=>togglediv2(idx)}>
                           <h1 className="font-semibold text-lg capitalize mb-4">{data2?.title} ({data2?.itemCards?.length})</h1>
                           <i className="fi fi-rs-angle-small-down font-extrabold text-2xl"></i>
                        </div>
                        {
                            toggleindex2===idx ?
                            data2.itemCards.map((data3,i2)=>(
                               <CardDet e={data3} i={i2}/>
                            )):<></>
                            }
                        </>
                    )):<></>
                    }
                </div>))
}
export default Foodmenu;