import React from "react";
import "./style.css";

const App = () => {
  const [contar, setContar] = React.useState(0);
  function adicionarValor() {
    setContar(contar + 1);
  }
  function subtrairValor() {
    setContar(contar - 1);
  }
  function zerarContador() {
    setContar(0);
  }
  return (
    <div>
      <h1>Contador Manual</h1>
      <p>{contar}</p>
      <button onClick={adicionarValor}>+</button>
      <button className="botaoReset" onClick={zerarContador}>
        reset
      </button>
      <button onClick={subtrairValor}>-</button>
    </div>
  );
};

export default App;
