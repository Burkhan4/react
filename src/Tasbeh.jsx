import { useState } from "react";
import "./Tasbeh.css";

function Tasbeh () {
    let [count, setCount] = useState(0);
    return (
        <div className="tasbeh">
            <h2>Tasbeh</h2>
            <h3>{count}</h3>
            <button onClick={() => {
                setCount(++count);
            }}>sanash</button>
        </div>
    )
}

export default Tasbeh;