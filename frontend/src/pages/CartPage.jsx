import { useContext } from "react";
import { cartContext } from "contexts/cartContext";

export default function CartPage() {
  const { cart, incrementQuantity, decrementQuantity } =
    useContext(cartContext);

  return (
    <main className="p-5">
      <h1 className="text-4xl font-bold underline text-center">Cart</h1>
      <p>
        Cart Items: {cart.reduce((total, item) => total + item.quantity, 0)}
      </p>
      {cart.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cart.map((p) => (
            <li
              key={p.id}
              className="p-3 shadow rounded border-gray-500 border-2"
            >
              <img src={p.thumbnail} alt={p.title} />
              <h1 className="text-xl font-bold">{p.title}</h1>
              <p>Price: ${p.price}</p>
              <p>Rating: {p.rating}</p>
              <p>Category: {p.category}</p>
              <p>Quantity: {p.quantity}</p>
              <div className="flex gap-2 items-center">
                <button
                  onClick={() => incrementQuantity(p.id)}
                  className="cursor-pointer p-1 border"
                >
                  +
                </button>
                <button
                  onClick={() => decrementQuantity(p.id)}
                  className="cursor-pointer p-1 border"
                >
                  -
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p>
        Total Price:{" "}
        {cart.reduce((total, item) => total + item.price * item.quantity, 0)}
      </p>
    </main>
  );
}
