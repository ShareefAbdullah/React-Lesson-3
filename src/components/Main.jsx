import React from "react";
import {useDispatch, useSelector} from "react-redux";
import { MinusOne, PlusOne, ResetCounter } from "../actions";

export const Main = () => {
    const counter = useSelector((state) => state);

    const dispatch = useDispatch();

    const handlePlus = () => {
        dispatch(PlusOne());
    }

    const handleMinus = () => {
        dispatch(MinusOne());
    }

    const handleReset = () => {
        dispatch(ResetCounter());
    }
   
    return (
        <main className="main">
            <p className="number">{counter}</p>
            <div className="btn-container">
                <button className="add" onClick={handlePlus}>Увеличить</button>
                <button className="subtract" onClick={handleMinus}>Уменьшить</button>
                <button className="reset" onClick={handleReset}>Сбросить</button>
            </div>
        </main>
    )
}
