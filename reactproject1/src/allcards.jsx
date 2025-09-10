import Card from "./card"
import Arr from "./array"
function Allcards(props) {
    console.log(props)
    return (
        <div className=" flex justify-center items-center gap-[20px] flex-wrap">
            {Arr.map((e) => {
                if (props.data!=""&&e.title.toLowerCase().includes(props.data.toLowerCase())) {
                    return <Card key={e.id} title={e.title} price={e.price} image={e.thumbnail} des={e.description}></Card>
                }
            })}
        </div>);
}
export default Allcards;