import {useState } from "react";
import {useEffect } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);
    useEffect(()=>{/*console.log(count)*/document.title=count}, [count])

    function Increment() {
        setCount(count + 1);
    }

    function Decrement() {
        setCount(count - 1);
    }

    function Reset() {
        setCount(0);
    }

    return (
        <>
            <title>{count}</title>
            <h1>{count}</h1>

            <button onClick={Increment}>Increment</button>

            <button onClick={Decrement}>Decrement</button>

            <button onClick={Reset}>Reset</button>
        </>
    );
}
