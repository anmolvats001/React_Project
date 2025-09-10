function Card(props){
    return (
        <div className="bg-slate-200 w-[350px] h-[350px] flex-shrink-0 flex flex-col justify-between overflow-hidden p-4 rounded-xl">
            <img className="w-52 h-52" src={props.image} alt="" />
            <div>
                <h2>{props.title}</h2>
                <h4>${props.price}</h4>
            </div>
            <p>{props.des}</p>
        </div>
    )
}
export default Card;