import { Link, Outlet } from "react-router-dom";

function Home(){
    return(
        <div className="bg-black text-amber-50 h-screen">
            <div className="flex justify-between p-2">
                <Link to={"/project"}>project</Link>
                <Link to={"/home"}>logo</Link>
                <Link to={"/home"}>home</Link>
                <Link to={"/about"}>about us</Link>
            </div>
        <Outlet/> 
        {/* outlet is used to put the incoming code beneath the written code */}
        </div>
    )
}
export default Home