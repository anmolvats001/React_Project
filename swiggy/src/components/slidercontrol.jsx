import { useRef, useState } from "react";

function Control({divref,name}){
    let rightref=useRef();
    let leftref=useRef();
    let [val,setval]=useState(0);
    function hasReachedEnd(element) {
        return element.scrollLeft + element.clientWidth >= element.scrollWidth;
      }      
    function findprev(scrollOffset){
        divref.current.scrollBy({ left: -(divref.current.offsetWidth-scrollOffset), behavior:'smooth'});
        // console.log(-(divref.current.offsetWidth-scrollOffset))
        rightref.current.style.opacity=1;
        setval(scrollOffset)
        if(scrollOffset<=0){
            leftref.current.style.opacity="50%";
            setval(0);
        }
        else{
            leftref.current.style.opacity=1
        }
    }
    function findnext(scrollOffset){
        setval(scrollOffset)
        divref.current.scrollBy({ left: scrollOffset, behavior: 'smooth' });
        leftref.current.style.opacity=1
        if(scrollOffset>=divref.current.offsetWidth){
            setval(divref.current.offsetWidth);
        }
        else
        rightref.current.style.opacity=1;
    }
    return(
        <div className="flex justify-between items-center w-[100%]">
                <h1 className="text-2xl font-extrabold capitalize">{name}</h1>
                <div className="flex gap-2">
                <i onClick={()=>findprev(val-200)} ref={leftref} className="fi fi-rr-arrow-small-left px-1.5 pt-1 bg-gray-400 opacity-50 rounded-[50%]"></i>
                <i onClick={()=>findnext(val+200)} ref={rightref} className="fi fi-rr-arrow-small-right px-1.5 pt-1 bg-gray-400  rounded-[50%]"></i>
                </div>
         </div>
    )
}
export default Control;