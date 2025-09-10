function Shrimmer(){
    return(
        <div className="w-[100%] h-screen">
            <div className="h-[40%] bg-slate-800 flex flex-col justify-center items-center relative">
                <img className="w-[60px]" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/frappe_zmntd7" alt="" />
                <span className="loader absolute p-9 mb-16"></span>
                <h1 className="text-3xl capitalize font-extrabold text-white mt-10">Looking for great food near you</h1>
            </div>
            <div className="flex justify-center mt-5"> 
                <div className="w-[60%] flex flex-wrap gap-5">
                    <div className="w-[270px] h-[190px] bg-gray-300"></div>
                    <div className="w-[270px] h-[190px] bg-gray-300"></div>
                    <div className="w-[270px] h-[190px] bg-gray-300"></div>
                    <div className="w-[270px] h-[190px] bg-gray-300"></div>
                    <div className="w-[270px] h-[190px] bg-gray-300"></div>
                    <div className="w-[270px] h-[190px] bg-gray-300"></div>
                    <div className="w-[270px] h-[190px] bg-gray-300"></div>
                    <div className="w-[270px] h-[190px] bg-gray-300"></div>
            </div>
            </div>
        </div>
    )
}
export default Shrimmer;