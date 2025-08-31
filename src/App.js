import { useState } from "react";

function App() {
    const [num, setNum] = useState(0)
    function generateRandom() {
        const newNumber = Math.floor(Math.random() * 10) + 1
        setNum(newNumber)
    }
    function increment() {
        setNum(num + 1)
    }
    function decrement() {
        setNum(num - 1)
    }
    function reset() {
        setNum(0)
    }
    return (<div className="App">
        <h1>{num}</h1>
        <button onClick={generateRandom}>Random Number</button>
        <button onClick={increment}>INC</button>
        <button onClick={decrement}>DEC</button>
        <button onClick={reset}>Reset</button>
    </div>)
}
export default App