import { useState } from "react";
import { useContext } from "react";
import { CartContext } from "../CartContext";
import { useNavigate } from "react-router-dom";

function Home() {
    const shoes = [
        {
            id: 1,
            name: "White Sneaker",
            price: 1770,
            image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=464&auto=format&fit=crop",
        },
        {
            id: 2,
            name: "Brown Boot",
            price: 1990,
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=464&auto=format&fit=crop",
        },
        {
            id: 3,
            name: "Running Shoe",
            price: 2090,
            image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=879&auto=format&fit=crop",
        },
        {
            id: 4,
            name: "Sports Sneaker",
            price: 1199,
            image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=415&auto=format&fit=crop",
        },
    ];


    const { cart, setCart } = useContext(CartContext);

    const navigate = useNavigate();

    function addToCart(shoe) {
        const item = cart.find((item) => item.id === shoe.id);

        if (item) {
            const updatedCart = cart.map((item) => {
                if (item.id === shoe.id) {
                    return {
                        ...item,
                        quantity: item.quantity + 1,
                    };
                }
                return item;
            });

            setCart(updatedCart);
        } else {
            setCart([
                ...cart,
                {
                    ...shoe,
                    quantity: 1,
                },
            ]);
        }
    }

    function removeItem(id) {
        const updatedCart = cart
            .map((item) => {
                if (item.id === id) {
                    return {
                        ...item,
                        quantity: item.quantity - 1,
                    };
                }
                return item;
            })
            .filter((item) => item.quantity > 0);

        setCart(updatedCart);
    }

    let total = 0;

    cart.forEach((item) => {
        total += item.price * item.quantity;
    });

    return (
        <>
            <nav className="p-4 bg-gray-200 border-b border-gray-300 shadow-md flex items-center gap-20">
                <div className="size-10 bg-amber-50 rounded-full flex justify-center items-center text-xl">
                    🦌
                </div>

                <ul className="flex gap-10 font-serif">
                    <li>
                        <a href="#" className="font-bold">Home</a>
                    </li>
                    <li>
                        <a href="#">Categories</a>
                    </li>
                    <li>
                        <a href="#">About Us</a>
                    </li>
                </ul>
            </nav>

            <div className="min-h-screen bg-gray-100 p-8">
                <div className="flex gap-8">

                    <div className="flex gap-10 flex-wrap">
                        {shoes.map((shoe) => (
                            <div
                                key={shoe.id}
                                className="w-72 bg-white rounded-lg shadow-md overflow-hidden"
                            >
                                <img
                                    src={shoe.image}
                                    alt={shoe.name}
                                    className="h-64 w-full object-cover"
                                />

                                <div className="bg-orange-100 p-4">
                                    <h2 className="text-xl font-bold">{shoe.name}</h2>

                                    <p className="mt-2 text-lg">₹{shoe.price}</p>

                                    <button
                                        onClick={() => addToCart(shoe)}
                                        className="mt-4 border border-black px-4 py-2 rounded hover:bg-black hover:text-white"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="w-80 bg-white rounded-lg shadow-md p-6">
                        <h1 className="text-3xl font-bold mb-6">Cart</h1>

                        {cart.length === 0 ? (
                            <p>No items in cart</p>
                        ) : (
                            <>
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex justify-between items-center border-b pb-4 mb-4"
                                    >
                                        <div>
                                            <h3 className="font-semibold">{item.name}</h3>
                                            <p>₹{item.price}</p>
                                            <p>Qty: {item.quantity}</p>
                                        </div>

                                        <div className="flex gap-3 items-center">
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="bg-orange-100 px-3 rounded"
                                            >
                                                -
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() => addToCart(item)}
                                                className="bg-orange-100 px-3 rounded"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                <h2 className="text-2xl font-bold text-center mt-6">
                                    Total: ₹{total}
                                </h2>
                                <button
                                    onClick={() => navigate("/payment")}
                                    className="w-full mt-4 bg-green-500 text-white py-2 rounded"
                                >
                                    Proceed to Payment
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;