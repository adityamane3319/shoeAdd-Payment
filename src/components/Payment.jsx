import { useState, useContext } from "react";
import { CartContext } from "../CartContext";
import { useNavigate } from "react-router-dom";

function Payment() {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [cvv, setCvv] = useState("");

  let total = 0;
  cart.forEach((item) => {
    total = total + item.price * item.quantity;
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "" || card === "" || cvv === "") {
      alert("Fill all details");
      return;
    }

    alert("Payment Successful");
    setName("");
    setCard("");
    setCvv("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Payment Page</h1>
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Your Items</h2>
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between mb-2">
            <p>{item.name}</p>
            <p>Qty: {item.quantity}</p>
          </div>
        ))}

        <h3 className="font-bold mt-4">Total: ₹{total}</h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-5">

          <input
            type="text"
            placeholder="Name on Card"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Card Number"
            value={card}
            onChange={(e) => setCard(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="CVV"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            className="border p-2 rounded"
          />

          <button type="submit"className="bg-blue-500 text-white py-2 rounded">
            Pay Now
          </button>

        </form>

        <button onClick={() => navigate("/")} className="mt-4 bg-gray-400 text-white px-4 py-2 rounded">
          Continue Shopping
        </button>

      </div>
    </div>
  );
}

export default Payment;