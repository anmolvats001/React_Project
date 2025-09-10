import { useEffect, useRef, useState } from "react";

function Inpage({ teams, children }) {
  let [index, setindex] = useState(0);
  let hrref = useRef();
  let btnref = useRef();
  function indexsetter(btn, i) {
    let w = btn.offsetWidth;
    let l = btn.offsetLeft;
    hrref.current.style.width = w + "px";
    hrref.current.style.left = l + "px";
    setindex(i);
  }
  useEffect(() => {
    indexsetter(btnref.current, 0);
  }, []);
  return (
    <>
      {
        <div className="bg-[#223577] pt-1 pb-1.5 flex justify-center gap-2.5 w-[52%] justify-self-center">
          {teams.map((e, i) => (
            <button
              ref={i == 0 ? btnref : null}
              className={
                "h-fit m-2.5 " + (index == i ? "text-white" : "text-gray-400")
              }
              key={i}
              onClick={(e) => {
                indexsetter(e.target, i);
              }}
            >
              {e}
            </button>
          ))}
        </div>
      }
      <hr ref={hrref} className="h-1 bg-white relative duration-700" />
      {children.length>1 ? (
        <div className=" flex justify-center flex-col items-center text-white">
          <div className="flex justify-between w-[30%] uppercase mb-2.5 text-3xl"><h1 className="flex w-[30%]">players</h1>
          <h1 className="flex w-[35%] text-gray-400">role</h1></div>
          {children[index]}
        </div>
      ) : null}
    </>
  );
}
export default Inpage;
