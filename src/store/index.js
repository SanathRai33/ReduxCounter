import { legacy_createStore as createStore } from "redux";

const initialState = {
  counter: 0,
  isShow: true,
  auth: {
    isAuthenticated: false,
  },
};

const counterReducer = (state = initialState, action) => {
  if (action.type === "increment") {
    return { ...state, counter: state.counter + 1 };
  }
  if (action.type === "decrement") {
    return { ...state, counter: state.counter - 1 };
  }
  if (action.type === "INCREMENTBY5") {
    return { ...state, counter: state.counter + 5 };
  }
  if (action.type === "DECREMENTBY5") {
    return { ...state, counter: state.counter - 5 };
  }
   if (action.type === "toggle") {
    return { ...state, isShow: !state.isShow};
  }
  if (action.type === "login") {
    return { ...state, auth: { isAuthenticated: true } };
  }
  if (action.type === "logout") {
    return { ...state, auth: { isAuthenticated: false } };
  }
  return state;
};

const store = createStore(counterReducer);

export default store;
