const redux = require("redux");

const counterReducer = (state = { counter: 0 }, action) => {
  if (action.type === "increment") {
    return {
      counter: state.counter + 1,
    };
  }

  if (action.type === "decrement") {
    return {
      counter: state.counter - 1,
    };
  }

  if (action.type === "INCREMENTBY2") {
    return {
      counter: state.counter + 2,
    };
  }

  if (action.type === "DECREMENTBY2") {
    return {
      counter: state.counter - 2,
    };
  }

  return state;
};

const store = redux.createStore(counterReducer);

const counterSubscriber = () => {
  const latestState = store.getState();
  console.log(latestState);
};

store.subscribe(counterSubscriber);

store.dispatch({ type: "increment" });
store.dispatch({ type: "increment" });
store.dispatch({ type: "increment" });
store.dispatch({ type: "increment" });
store.dispatch({ type: "increment" });

console.log("After increment:", store.getState().counter);

store.dispatch({ type: "decrement" });

console.log("After decrement:", store.getState().counter);

store.dispatch({ type: "INCREMENTBY2" });

console.log("After increment by 2:", store.getState().counter);

store.dispatch({ type: "DECREMENTBY2" });

console.log("After decrement by 2:", store.getState().counter);