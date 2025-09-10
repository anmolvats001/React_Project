import { useContext,useEffect } from "react";
import { CartDet, Length } from "../context/context";
import CardDet from "./carddet";
import CartData from "./cartdata";
import toast from "react-hot-toast";

function Cart(){
    let {cartdet,setcartdet}=useContext(CartDet);
    let {setlength}=useContext(Length);
    function deleteall(){
        setcartdet([])
        localStorage.setItem("cartdet",JSON.stringify([]))
        setlength(0)
        toast.success("Cart Is Emptied")
    }
    function setlocalstorage(){
        let data=JSON.parse(localStorage.getItem("cartdet"))
          setcartdet(data);
          setlength(cartdet.length)
    }
     useEffect(()=>{
        setlocalstorage();
     },[])
        // console.log(cartdet)
    if(cartdet?.length==0)return <div className="flex justify-center items-center"><img className="p w-[30%] h-[40%]" src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png" alt="" /></div>
    return (
        <>
         <div className="flex flex-col  items-center p">
            <img className="w-[200px] h-[100%] object-cover "
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            `${cartdet[0]?.card?.info?.imageId}`
          }
          alt=""
        />
            <h1 className="text-2xl font-extrabold">{cartdet[0].resname}</h1>
         </div>
        <div className="flex justify-center ">
            <div className=" w-[60%]">
            {
                
                cartdet.map((e,i)=>{
            return <CartData e={e} i={i}/>
        })
            }
        </div>
        
        </div>
        <div className="flex justify-center items-center">
            <div className="flex justify-between w-[60%]">
             <button className="text-xl p-1  font-extrabold border-0 cursor-pointer bg-red-500 capitalize text-white" onClick={deleteall}>clear cart</button>
             <button className="text-xl p-1  font-extrabold border-0 cursor-pointer bg-green-700 capitalize text-white">check out</button>
        </div>
        </div>
        </>
    )
}
export default Cart;