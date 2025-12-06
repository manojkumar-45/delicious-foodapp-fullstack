import React, { useContext } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../Context/StoreContext";
import { useState } from "react";

const PlaceOrder = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const { cartItems, food_list } = useContext(StoreContext);
  const [paymentMethod, setPaymentMethod] = useState("");

  const subtotal = food_list.reduce((acc, item) => {
    if (cartItems[item._id] > 0) {
      return acc + item.price * cartItems[item._id];
    }
    return acc;
  }, 0);

  const deliveryFee = subtotal > 0 ? 30 : 0;
  const total = subtotal + deliveryFee;

  
const handlePlaceOrder = async () => {
  const items = food_list
    .filter((item) => cartItems[item._id] > 0)
    .map((item) => ({
      itemName: item.name,
      quantity: cartItems[item._id],
      itemPrice: item.price
    }));

  const payload = {
    customerName: name,
    phoneNumber: phone,
    fullAddress: address,
    paymentMethod,
    total,
    items
  };

  try {
    const res = await fetch("http://localhost:8080/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      console.error("Failed to place order");
      return;
    }

    const savedOrder = await res.json();
    console.log("ORDER SAVED:", savedOrder);

    window.location.href = "/success";

  } catch (err) {
    console.error("Error placing order:", err);
  }
};


  return (
    <div className="place-order">
      <div className="place-order-left">
        <h2>Delivery Information</h2>
        <form className="delivery-form">
          <input
            type="text"
            placeholder="Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone Number"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Full Address"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <div className="option-tabs">
            <label>Payment Method:</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="payment-select"
            >
              <option value="">-- Select Payment --</option>
              <option value="cod">Cash on Delivery (COD)</option>
              <option value="upi">UPI Payment</option>
            </select>

            <p>Selected: {paymentMethod}</p>
          </div>
        </form>
      </div>

      <div className="place-order-right">
        <h2>Order Summary</h2>
        <div className="summary-items">
          {food_list.map((item) => {
            if (cartItems[item._id] > 0) {
              return (
                <div className="summary-row" key={item._id}>
                  <p>
                    {item.name} x {cartItems[item._id]}
                  </p>
                  <p>₹{item.price * cartItems[item._id]}</p>
                </div>
              );
            }
            return null;
          })}
        </div>

        <hr />

        <div className="summary-row">
          <p>Subtotal</p>
          <p>₹{subtotal}</p>
        </div>
        <div className="summary-row">
          <p>Delivery Fee</p>
          <p>₹{deliveryFee}</p>
        </div>
        <div className="summary-row total">
          <b>Total</b>
          <b>₹{total}</b>
        </div>

        <button className="payment-btn" onClick={handlePlaceOrder}>
          Proceed To Payment
        </button>
      </div>
    </div>
  );
};

export default PlaceOrder;
