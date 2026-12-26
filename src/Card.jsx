import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CounterContext } from "./CounterProvider";
import { CartContext } from "./CartProvider";

export default function Card({ product }) {
  const { increment } = useContext(CounterContext);
  const { addToCart } = useContext(CartContext);
  return (
    <div className="card">
      <img
        className="card-img-top"
        src={product.image}
        height={200}
        alt="Title"
      />
      <div className="card-body">
        <h4 className="card-title">{product.title.substring(0, 10)}</h4>
        <p className="card-text">{product.price}</p>
        <Link to={`/details/${product.id}`} className="btn btn-warning w-100">
          More Details
        </Link>
        <button
          className="btn btn-warning w-100 mt-2"
          onClick={() => {
            (addToCart(product), increment());
          }}
        >
          Add To Cart<i class="fa-solid fa-cart-plus"></i>
        </button>
      </div>
    </div>
  );
}
