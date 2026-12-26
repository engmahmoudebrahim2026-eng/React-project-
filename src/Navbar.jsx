import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CounterContext } from "./CounterProvider";
import { CartContext } from "./CartProvider";

export default function Navbar() {
  const [mode, setmode] = useState(false);
  document.documentElement.setAttribute("data-bs-theme", mode ? "dark" : "light")
  const { count } = useContext(CounterContext)
  const { cart } = useContext(CartContext)
  const [categories, setCategories] = useState([]);
  const [id, setId] = useState("");
  const navigate = useNavigate();
  function goToDetails() {
    navigate(`/details/${id}`);
  }
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products/categories")
      .then((res) => setCategories(res.data));
  }, []);
  console.log(categories); //For Testing

  return (
    <nav className="navbar navbar-expand-sm navbar-light bg-body-tertiary">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Amazon
        </NavLink>
        <button
          className="navbar-toggler d-lg-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapsibleNavId"
          aria-controls="collapsibleNavId"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="collapsibleNavId">
          <ul className="navbar-nav me-auto mt-2 mt-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link active" to="#" aria-current="page">
                Home
                <span className="visually-hidden">(current)</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">
                About
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="dropdownId"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Category
              </a>
              <div className="dropdown-menu" aria-labelledby="dropdownId">
                {categories.map((category) => (
                  <NavLink
                    className="dropdown-item"
                    to={`/products/${category}`}
                  >
                    {category}
                  </NavLink>
                ))}
              </div>

            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={() => setmode(!mode)}>
                {mode ? "🌞" : "🌙"}
              </a>
            </li>
          </ul>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="d-flex my-2 my-lg-0"
          >
            <input
              className="form-control me-sm-2"
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Search"
            />
            <Link
              className="btn btn-outline-success my-2 my-sm-0"
              // type="submit"
              to={`/details/${id}`}
            // onClick={goToDetails}
            >
              Search
            </Link>
            {/* <button
              className="btn btn-outline-success my-2 my-sm-0"
              type="submit"
              onClick={goToDetails}
            >
              Search
            </button> */}
          </form>
          <Link to={"/cart"} type="button" class="btn btn-warning ms-2 position-relative">
            <i class="fa-solid fa-cart-plus"></i>
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {/* {count} */}
              {cart.length}
              <span class="visually-hidden">unread messages</span>
            </span>
          </Link>
          {/* <h3 className="text-black">{id}</h3>For Testing */}
        </div>
      </div>
    </nav>
  );
}
