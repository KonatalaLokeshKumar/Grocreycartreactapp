import React from "react";

const Cart = ({ cartItems, setCartItems }) => {

  // const removeItem = (id) => {
  //   const updated = cartItems.filter((item) => item.id !== id);
  //   setCartItems(updated);
  // };
const updateQty = (id, change) => {
  const updated = cartItems
    .map((item) =>
      item.id === id ? { ...item, qty: item.qty + change } : item
    )
    .filter((item) => item.qty > 0); // ✅ remove if qty = 0

  setCartItems(updated);
};

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <h4>No items in cart</h4>
      ) : (
        cartItems.map((item) => (
          <div key={item.id} style={{ marginBottom: "20px" }}>
            <h4>{item.name}</h4>
            <p>{item.price}</p>
            <p>Qty: {item.qty}</p>
             <button onClick={() => updateQty(item.id, +1)}>+ Add</button>
             <button onClick={() => updateQty(item.id, -1)}>- Remove</button>
                {/* <br/><button onClick={() => removeItem(item.id)}>
              Remove
            </button> */}
            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;