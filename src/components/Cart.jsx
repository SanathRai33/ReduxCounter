import { useSelector, useDispatch } from "react-redux";
import { cartActions } from "../store/cartSlice";
import classes from "./Cart.module.css";

const Cart = () => {
    const dispatch = useDispatch();
    const cartIsVisible = useSelector((state) => state.ui.cartIsVisible);
    const items = useSelector((state) => state.cart.items);

    if (!cartIsVisible) return null;

    return (
        <section className={classes.cart}>
            <h2>Your Shopping Cart</h2>
            {items.length === 0 && <p className={classes.empty}>Cart is empty.</p>}
            <ul>
                {items.map((item) => (
                    <li key={item.id} className={classes.item}>
                        <header>
                            <h3>{item.name}</h3>
                            <div className={classes.price}>
                                ${item.totalPrice.toFixed(2)}
                                <span> (${item.price.toFixed(2)}/item)</span>
                            </div>
                        </header>
                        <div className={classes.details}>
                            <div className={classes.quantity}>x {item.quantity}</div>
                            <div className={classes.actions}>
                                <button
                                    onClick={() => dispatch(cartActions.removeItemFromCart(item.id))}
                                >
                                    −
                                </button>
                                <button
                                    onClick={() =>
                                        dispatch(
                                            cartActions.addItemToCart({
                                                id: item.id,
                                                title: item.name,
                                                price: item.price,
                                            })
                                        )
                                    }
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Cart;