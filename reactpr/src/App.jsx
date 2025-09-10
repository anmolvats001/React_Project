import Project from "./project";
let arr=[{title:"nike",price:400},
  {title:"gucci",price:700},
  {title:"nike",price:400}
];
function final(){
  return(
    arr.map((e)=>{
     return <Project title={e.title} price={e.price}></Project>
    })
  ) 
}
export default final;