import React, { useState } from "react";

export const Main = () => {
    const [counter, setCounter] = useState(0);

    const plus = () => {
        setCounter(counter + 3);
    }

    const minus = () => {
        if (counter > 1) {
            setCounter(counter - 2);
        }
    }

    const reset = () => {
        setCounter(0);
        console.log(counter);
    }

    return (
        <main className="main">
            <p className="number">{counter}</p>
            <div className="btn-container">
                <button className="add" onClick={plus}>Увеличить</button>
                <button className="subtract" onClick={minus}>Уменьшить</button>
                <button className="reset" onClick={reset}>Сбросить</button>
            </div>
        </main>
    )
}