import { useState } from 'react'
import Cart from './Cart';
import CartDetails from './CartDetails';
import '../styles/App.css';
const arr = [{
  id:1,
  prodName:"Samsung Galaxy Fold 4",
  buttonContent: "Add Item"
},
{
  id:2,
  prodName:"Iphone 14 pro",
  buttonContent: "Add Item"
},{
  id:3,
  prodName:"Pixel 5",
  buttonContent: "Add Item"
},{
  id:4,
  prodName:"Mi NOTE 6",
  buttonContent: "Add Item"
},{
  id:5,
  prodName:"Fire Stick",
  buttonContent: "Add Item"
},{
  id:6,
  prodName:"One Plus Nord",
  buttonContent: "Add Item"  
}];

function App() {
  const [cartList,setCartList] = useState([]);
  function handleCartItem(event){
    setCartList((prev) => [...prev,event.target.id]);
  }

  function handleRemoveCartItem(event){
    setCartList((prev)=> prev.filter((item)=>{
      return item!==event.target.id;
  }))
  }
  console.log("cart list ",cartList);
  return (
    <>
      <div id='main'>
        <h1>List of Products</h1>
        <div className='container'>
        {
          arr.map(item=>(
            <Cart key={item.id} handleCartItem={handleCartItem} item={item}/>
          ))
        }
        </div>
        <div className='cart'>
          <h1>Cart</h1>
           {
           cartList.length===0 ? 
           <p>There are no items in the cart</p> :
           arr.map((item)=>(
              cartList.includes(String(item.id)) && <CartDetails key={item.id} item={item} handleRemoveCartItem={handleRemoveCartItem}/>
           )) 
           }
        </div>
      </div>
    </>
  )
}

export default App
