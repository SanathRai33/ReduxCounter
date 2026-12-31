import { useDispatch, useSelector } from "react-redux";
import { uiActions } from "../store/uiSlice";
import classes from "./Header.module.css";

const Header = () => {
  const dispatch = useDispatch();
  
  const cartCount = useSelector((state) => state.cart.totalQuantity);

  return (
    <header className={classes.header}>
      <h1>ReduxCart</h1>
      <nav>
        <ul>
          <li>
            <button onClick={() => dispatch(uiActions.toggle())}>
              <span>My Cart</span>
              <span className={classes.badge}>{cartCount}</span>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;