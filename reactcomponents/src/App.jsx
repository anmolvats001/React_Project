import Product from "./product";
function final(){
  let data=[{title:"gucci",price:599},
    {title:"armaani",price:300},
    {title:"armaani",price:300},
    {title:"armaani",price:300}
  ]
  // return( 
  //   // <>
  //   // <Product title="nike" price="599"></Product>
  //   // <Product title="gucci" price="59"></Product>
  //   // </>

  // )
  return (
    //for loop does not work in jsx 
    (data.map((dt)=>{
      return <Product title={dt.title} price={dt.price}></Product>
    }))
  )
}
export default final;