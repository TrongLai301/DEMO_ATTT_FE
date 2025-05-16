import "./Sidebar.css";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import StorefrontIcon from "@mui/icons-material/Storefront";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LoginIcon from "@mui/icons-material/Login";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logout } from "../token/AuthContext";
export default function Sidebar({ onSearch }) {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  var login;
  if (currentUser) {
    login = true;
  } else {
    login = false;
  }
  const [query, setQuery] = useState("");
  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      onSearch(query);
    }
  };
  return (
    <div className="">
      <div className="flex flex-row  p-5">
        <div className="flex flex-row items-center w-full">
          <Link to={"/introduce"}>
            <div className="mr-4">
              <img
                className="image"
                src="src/assets/Image/gozic.png"
                alt="gozic"
              ></img>
            </div>
          </Link>
          <nav className="mr-8">
            <ul className="flex flex-row gap-4 text-lg">
              <Link to={'/home'}>
                <li>Home</li>
              </Link>
              <li>Đồ Nam</li>
              <li>Đồ Nữ</li>
              <li>Đồ Bé trai</li>
              <li>Đồ Bé gái</li>
            </ul>
          </nav>
          <div className="search">
            <input
              className="input-search w-full p-2"
              placeholder="Bạn muốn tìm gì?"
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              value={query}
            />
          </div>
        </div>
        <div className="logo flex flex-row items-center gap-4">
          {login ? (
            <div>
              <button
                onClick={() => {
                  Logout(navigate, currentUser);
                }}
              >
                <LoginIcon className="icon" />
              </button>
            </div>
          ) : (
            <div>
              <Link to={"/"}>
                <AccountCircleIcon className="icon" />
              </Link>
            </div>
          )}
          <div>
            <StorefrontIcon className="icon" />
          </div>
          <div>
            <ShoppingBagIcon className="icon" />
          </div>
          <div>
            <ShoppingCartIcon className="icon" />
          </div>
        </div>
      </div>
    </div>
  );
}
