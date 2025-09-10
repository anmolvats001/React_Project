import { useState } from "react";

function App(){
    let[email,setval]=useState("");
    let[pass,passval]=useState("");
    let res;
    function emaildet(e){
        setval(e.target.value);
    }
    function passdet(e){
        passval(e.target.value);
    }
    function valuesetter(e){
        e.preventDefault();
        res={email:email,pass:pass};
    }
    return (
        <>
        <h1>Anmol form</h1>
        <form action="">
        <input type="email" placeholder="enter the email" onChange={emaildet} value={email}/> 
        <input type="password"placeholder="enter the password" onChange={passdet} />
        <button onClick={valuesetter}>sign in</button>
        </form>
        </>
    )
    //as we can see by putting value=email we are creating a loop 
    //1 on change email= value then value= email
}
export default App;