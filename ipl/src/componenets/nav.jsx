import { Children, useEffect, useRef, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Inpage from "./Inpage";

// function Nav(){
//     let hrref= useRef();
//     let reflink=useRef();
//     function indexchanger(e){
//         hrref.current.style.width=e.target.offsetWidth +"px";
//         hrref.current.style.left=e.target.offsetLeft +"px"
//     }
//     useEffect(()=>(
//     hrref.current.style.width=reflink.current.offsetWidth +"px"),[])
//     return (
//         <>
//         <div className="flex gap-2">
//             <Link to={"/"} ref={reflink}  onClick={(e)=> indexchanger(e)} ><h1 className="p-2 bg-gray-300" >matches</h1></Link>
//             <Link to={"/points"}  onClick={(e)=>indexchanger(e)} ><h1  className="p-2 bg-gray-300">scoreboard</h1></Link>
//         </div>
//         <hr ref={hrref} className="h-1 bg-black relative duration-500" />
//         <Outlet/>
//         </>
//     )
// }
// export default Nav;
function Nav(){
    return(
        <>
            <Inpage teams={ [<Link to={"/"}>Matches</Link>,<Link to={"/points"}>Pointstable</Link>]}>{[]}</Inpage>
        <Outlet/></>
       
    )
}
export default Nav;