import '../styles/App.css';
function CartDetails({item,handleRemoveCartItem}){
   return(
      <>
         <div className="details">
          <span>{item.prodName}</span>
          <button className="rem-btn" id={item.id} onClick={handleRemoveCartItem}>Remove</button>
         </div>
      </>
   )
}
export default CartDetails;