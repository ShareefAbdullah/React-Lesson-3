import React from "react";

export const Main = () => {
    return (
        <main className="main">
            <p className="number">0</p>
            <div className="btn-container">
                <button className="add">Увеличить</button>
                <button className="subtract">Уменьшить</button>
                <button className="reset">Сбросить</button>
            </div>
        </main>
    )
}