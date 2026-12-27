import { useSelector, useDispatch } from "react-redux";
import classes from "./Counter.module.css";

const Counter = () => {
  const counter = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  const incrementBy5Handler = () => {
    dispatch({ type: "increment" });
  };

  const decrementBy5Handler = () => {
    dispatch({ type: "decrement" });
  };

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      <div className={classes.value}>{counter}</div>
      <button onClick={incrementBy5Handler}>Increment</button>
      <button onClick={decrementBy5Handler}>Decrement</button>
    </main>
  );
};

export default Counter;
