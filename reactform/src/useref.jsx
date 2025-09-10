import { useRef, useState } from "react";

function Useref(){
    let x=useRef("");
    let y =useRef("");
    let [data,setter]=useState({email:"",password:""});
    function emailsetter(){
        setter((prevdata)=>{
            return ({...prevdata,email:x.current.value});
        })
    }
    function passwordsetter(){
        setter((prevdata)=>{
            return ({...prevdata,password:y.current.value});
        })
    }
    function valuesetter(e){
        e.preventDefault();
        emailsetter();
        passwordsetter();
        console.log(data)
    }
    return (
        <>
        <h1>Anmol form</h1>
        <form action="">
        <input type="email" placeholder="enter the email" ref={x}/> 
        <input type="password"placeholder="enter the password"ref={y}  />
        <button onClick={valuesetter}>sign in</button>
        </form>
        </>
    )
}
export default Useref;