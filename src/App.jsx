import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import Header from "./components/Header";
import Cart from "./components/Cart";
import Products from "./components/Products";
import Notification from "./components/UI/Notification";
import { uiActions } from "./store/uiSlice";
import { cartActions } from "./store/cartSlice";

function App() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const isInitial = useRef(true);

  useEffect(() => {
    const fetchCartData = async () => {
      dispatch(
        uiActions.showNotification({
          status: "pending",
          title: "Sending...",
          message: "Sending cart data!",
        })
      );

      try {
        const response = await fetch(
          "https://react-auth-3117c-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json"
        );

        if (!response.ok) {
          throw new Error("Fetching cart data failed.");
        }

        const cartData = await response.json();
        dispatch(
          cartActions.replaceCart({
            items: cartData.items || [],
            totalQuantity: cartData.totalQuantity || 0,
          })
        );

        dispatch(
          uiActions.showNotification({
            status: "success",
            title: "Success!",
            message: "Fetched cart data successfully!",
          })
        );
      } catch (error) {
        dispatch(
          uiActions.showNotification({
            status: "error",
            title: "Error!",
            message: "Fetching cart data failed!",
          })
        );
      }
    };

    fetchCartData();
  }, [dispatch]);

  useEffect(() => {
    if (isInitial.current) {
      isInitial.current = false;
      return;
    }

    const sendCartData = async () => {
      dispatch(
        uiActions.showNotification({
          status: "pending",
          title: "Sending...",
          message: "Sending cart data!",
        })
      );

      try {
        const response = await fetch(
          "https://react-auth-3117c-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json",
          {
            method: "PUT",
            body: JSON.stringify(cart),
            headers: { "Content-Type": "application/json" },
          }
        );

        if (!response.ok) {
          throw new Error("Sending cart data failed.");
        }

        dispatch(
          uiActions.showNotification({
            status: "success",
            title: "Success!",
            message: "Sent cart data successfully!",
          })
        );
      } catch (error) {
        dispatch(
          uiActions.showNotification({
            status: "error",
            title: "Error!",
            message: "Sending cart data failed!",
          })
        );
      }
    };

    sendCartData();
  }, [cart, dispatch]);

  const notification = useSelector((state) => state.ui.notification);

  return (
    <>
      {notification && (
        <Notification
          status={notification.status}
          title={notification.title}
          message={notification.message}
        />
      )}
      <Header />
      <Cart />
      <Products />
    </>
  );
}

export default App;