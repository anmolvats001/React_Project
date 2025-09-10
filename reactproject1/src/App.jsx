import { useState } from "react";
import Allcards from "./allcards";

function App() {
  var [val, setdata] = useState("");
  let [val1,setdata1]=useState("");
  function changedata() {
    setdata1(val);
  }
  return (
    <>
      <div className="text-center pt-1">
        <h1 className="text-3xl font-bold uppercase mt-4 mb-3">raste ka maal saste me</h1>
        <input className="w-60 bg-slate-200 p-1 rounded-2xl" type="text" onChange={(e) => {
          setdata(e.target.value);
        }} name="" id="" placeholder="search what you want to search" />
        <button className="ml-5 p-1 text-lg font-semibold bg-slate-100 rounded-2xl" onClick={changedata}>search</button>
      </div>
      <Allcards data={val1}></Allcards>
    </>
  )
}
export default App;