import React from "react";
import Logo from "../assets/logo1.svg"

export const Header = () => {
    return (
        <header className="header">
            <img src={Logo} alt="" />
            <ul className="top-list">
                <li><a href="#">Главная</a></li>
                <li><a href="#">О нас</a></li>
                <li><a href="#">Контакты</a></li>
            </ul>
        </header>
        
    )
}