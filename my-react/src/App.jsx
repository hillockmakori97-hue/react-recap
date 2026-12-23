import { useState } from "react";
import Navbar from "./components/Navbar";
function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  function increaseCount() {
    setCount(count + 1);
  }

  function changeName() {
    setName("Hillock");
  }

  return (
    <div>
      <Navbar />
      <h1>{count}</h1>
      <button onClick={increaseCount}>Increase Count</button>
      <h1>Hello {name}</h1>
      <button onClick={changeName}>Change name </button>
    </div>
  );
}

export default App;
