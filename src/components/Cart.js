import '../styles/App.css';
function Cart({handleCartItem,item}){
  return(
    <>
       <div className="item">
         <div className='content'>
           <p className="product-name">{item.prodName}</p>
           <button id={item.id} className="btn" onClick={handleCartItem}>{item.buttonContent}</button>
         </div>
       </div>
    </>
  )
}
export default Cart;