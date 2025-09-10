import { useEffect, useState } from "react";

function App(){
  let [tit,settit]=useState({title:"",des:""});
  let [alltodo,setall]= useState([]);
  function titsetter(e){
    settit((prev)=>
      ({...prev,title:e.target.value})
    );
  }
  function dessetter(e){
    settit((prev)=>
      ({...prev,des:e.target.value})
    )
  }
  function finder(){
    if(tit.title!=""|| tit.des!=""){
    setall((prev)=>(
      [...prev, tit]
    ))
    // console.log(alltodo);
    localStorage.setItem("todos",JSON.stringify([...alltodo,tit]))
    settit({title:"",des:""});
  }
  else{
    alert("write something before submitting")
  }
  }
  function deleteval(key){
    let dt= JSON.parse(localStorage.getItem("todos"));
    dt.splice(key,1);
    localStorage.setItem("todos",JSON.stringify(dt));
    setall(dt);
  }
  function deletealltodo(){
    setall([]);
    localStorage.setItem("todos",JSON.stringify([]))
  }
  useEffect(()=>{
    setall(JSON.parse(localStorage.getItem("todos"))||[])
  },[])
  return (
    <>
    <div className="flex flex-col p-5  items-center w-[100%] gap-3" >
      <h1 className="font-extrabold text-3xl">Todo list</h1>
      <input value={tit.title} type="text" onChange={titsetter} placeholder="todo" className="w-lg rounded-3xl p-1 capitalize bg-amber-50"/>
      <input value={tit.des} type="text" onChange={dessetter} placeholder="description" className="w-lg rounded-3xl p-1 capitalize bg-amber-50"/>
      <button onClick={finder} className="border-2 rounded-3xl p-1 pl-2.5 pr-2.5 font-bold bg-amber-300">Add TODO</button>
      <button onClick={deletealltodo} className=" rounded-3xl p-1 pl-2.5 pr-2.5 font-bold bg-amber-800 text-amber-50">Clear All TODOS</button>
      <div className=" w-[100%] h-fit flex flex-col items-center mt-3.5 gap-3.5">
      {
        alltodo.map((e, key)=>(
          <div key={key} className="flex  bg-blue-200 rounded-2xl justify-between w-[40%] items-center p-3 gap-17">
            <div className="flex gap-5 justify-center items-center w-[70%]">
              <h1 className="font-bold text-3xl">{key+1}</h1>
              <div className="w-[100%]">
              <h1 className="font-semibold text-3xl capitalize">{e.title}</h1>
              <h2 className="opacity-70 capitalize">{e.des}</h2>
              </div>
            </div>
            <button className="rounded-3xl p-4 bg-red-700 font-semibold text-[20px] capitalize" onClick={()=>{
              deleteval(key);
            }}>delete</button>
          </div>
        ))
      }
    </div>
    </div>
    </>
  )
}
export default App;