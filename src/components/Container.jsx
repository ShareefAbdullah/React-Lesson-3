import React from "react";
import { Header } from "./Header";
import { Main } from "./Main";

export const Container = () => {
    return (
        <div className="container">
            <Header />
            <hr />
            <Main />
        </div>
    )
}