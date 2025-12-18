import React, { useState } from "react";

export default function Matrixcalculator() {
  const [rows, setRows] = useState(2);
  const [columns, setColumns] = useState(2);
  const [matOne, setMatOne] = useState([]);
  const [matTwo, setMatTwo] = useState([]);
  const [result, setResult] = useState([]);

  const genertMatrix = () => {
    const sumI = Array(rows)
      .fill()
      .map((_, i) =>
        Array(columns)
          .fill()
          .map((_, j) => i + j)
      );

    const mullI = Array(rows)
      .fill()
      .map((_, i) =>
        Array(columns)
          .fill()
          .map((_, j) => i * j)
      );

    setMatOne(sumI);
    setMatTwo(mullI);
    setResult([]);
  };

  const addMatrix = () => {
    const res = matOne.map((row, i) => row.map((val, j) => val + matTwo[i][j]));
    setResult(res);
  };

  const render = (mat, title) => (
    <div>
      <h3>{title}</h3>
      {mat.map((row, i) => (
        <div key={i}>
          {row.map((val, j) => (
            <span key={j}>{val}</span>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <h1>Matrix Calculator</h1>
      <div>
        <label htmlFor="">row:</label>
        <input
          type="text"
          min="1"
          value={rows}
          onChange={(e) => setRows(Number(e.target.value))}
        />
        <label htmlFor="">colum:</label>
        <input
          type="text"
          min="1"
          value={columns}
          onChange={(e) => setColumns(Number(e.target.value))}
        />
        <br /> <br />
        <button onClick={genertMatrix}>GenertMat</button>
      </div>

      <div>
        {matOne.length > 0 && render(matOne, "Matrix One (i + j)")}
        {matTwo.length > 0 && render(matTwo, "Matrix Two (i * j)")}
        {result.length > 0 && render(result, "Matrix Result (sumI + mullI)")}
      </div>

      {matOne.length > 0 && <button onClick={addMatrix}> Add Matrix</button>}
    </div>
  );
}
