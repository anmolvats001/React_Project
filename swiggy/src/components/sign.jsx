import { signInWithPopup, signInWithRedirect } from "firebase/auth";
import { auth, provider } from "../firebase/firebaseauth";
import {useDispatch, useSelector } from 'react-redux';
import { deletesignin, setdata, setstate2 } from "../reduxfolder/signinslice";
function Sign(){
    let signin=useSelector((state=>state.signin))
    let dispatch=useDispatch();
  async function handler(){
        let data=await signInWithPopup(auth,provider);
        console.log(data);
        dispatch(setdata({name:data.user.displayName,image:data.user.photoURL}));
         dispatch(setstate2());
    }
    function deletedata(){
        dispatch(deletesignin({}))
         dispatch(setstate2());
    }
    function toogle(){
        dispatch(setstate2());

    }
    return (
        <div>
            <div className="p-16 pb-2.5"><i className="fi fi-bs-cross block text-black cursor-pointer" onClick={toogle}></i></div>
            {(!signin.data) ?<div className="relative w-[100%] flex justify-between p-16 pt-0">
                <div><h1 className="text-3xl font-extrabold">Login</h1> <button className="p-2 text-[15px] font-semibold rounded-3xl bg-gray-500 text-white mt-3.5 px-2.5 capitalize" onClick={handler}>sign in with google </button></div>
                <img className="w-[100px] relative right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/Image-login_btpq7r" alt="" />
                </div>:
            <div className="relative w-[100%] flex justify-between p-16 pt-0">
                <div><h1 className="text-3xl font-extrabold">Log Out</h1> <button className="p-2 text-[15px] font-semibold rounded-3xl bg-gray-500 text-white mt-3.5 px-2.5 capitalize" onClick={deletedata}>Log out </button></div>
                <img className="w-[100px] relative right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/Image-login_btpq7r" alt="" />
                </div>}

        </div>
    )
}
export default Sign;