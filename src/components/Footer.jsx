import React from "react";
import Logo2 from "../assets/logo2.svg"

export const Footer = () => {
    return (
        <footer className="footer">
            <img className="footer-logo" src={Logo2} alt="" />
            <ul className="bottom-list">
                <li><a href="#">Партнерам</a></li>
                <li><a href="#">Разработчикам</a></li>
                <li><a href="#">Вакансии</a></li>
            </ul>
            <p>“Lincode”, 2023г</p>
        </footer>
    )
}