import { useEffect, useState } from "react";

function Effect() {
  const [count, setCount] = useState(0);
  const [calculation, setCalculation] = useState(0);
  //   useEffect(() => {
  //     setTimeout(() => {
  //       setCount((count) => count + 1);
  //     }, 1000);
  //   }, []);
  useEffect(() => {
    setCalculation(() => count * 2);
  }, [count]); 
  return (
    <>
      {/* <h1>I've rendered {count} times!</h1> */}
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <p>Calculation: {calculation}</p>
    </>
  );
}

export default Effect;
