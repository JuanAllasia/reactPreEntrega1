import React from "react";
import CartWidget from "./CartWidget";

const NavBar= () => {
    return (
        <nav className="navbar">
            <div className="nombrepage">
                <h2>78NoSport</h2>
            </div>

            <div className="enlaces">
                <ul className="links1">
                    <li><a href="">inicio</a></li>
                    <li><a href="">productos</a></li>
                    <li><a href="">carrito</a></li>
                </ul>
            </div>

            <CartWidget/>
        </nav>
    );
};
export default NavBar;
