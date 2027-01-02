import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { uiActions } from "./uiSlice";

const url =
  "https://react-auth-3117c-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json";

export const sendCartData = createAsyncThunk(
  "cart/sendCartData",
  async (cart, { rejectWithValue, dispatch }) => {
    dispatch(
      uiActions.showNotification({
        status: "pending",
        title: "Sending...",
        message: "Sending cart data!",
      }),
    );

    try {
      const response = await fetch(`${url}`, {
        method: "PUT",
        body: JSON.stringify(cart),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error("Sending cart data failed.");
      }

      dispatch(
        uiActions.showNotification({
          status: "success",
          title: "Success!",
          message: "Sent cart data successfully!",
        }),
      );

      return cart;
    } catch (error) {
      dispatch(
        uiActions.showNotification({
          status: "error",
          title: "Error!",
          message: "Sending cart data failed!",
        }),
      );
      return rejectWithValue(error.message);
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalQuantity: 0,
  },
  reducers: {
    replaceCart(state, action) {
      state.totalQuantity = action.payload.totalQuantity;
      state.items = action.payload.items;
    },
    addItemToCart(state, action) {
      const newItem = action.payload;
      const existing = state.items.find((item) => item.id === newItem.id);

      if (!existing) {
        state.items.push({
          id: newItem.id,
          price: newItem.price,
          quantity: 1,
          totalPrice: newItem.price,
          name: newItem.title,
        });
      } else {
        existing.quantity++;
        existing.totalPrice += newItem.price;
      }
      state.totalQuantity++;
    },
    removeItemFromCart(state, action) {
      const id = action.payload;
      const existing = state.items.find((item) => item.id === id);
      if (!existing) return;

      if (existing.quantity === 1) {
        state.items = state.items.filter((item) => item.id !== id);
      } else {
        existing.quantity--;
        existing.totalPrice -= existing.price;
      }
      state.totalQuantity--;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(sendCartData.fulfilled, (state, action) => {
      console.log("cart data sent", action.payload);
    });
    builder.addCase(sendCartData.rejected, (state, action) => {
      console.log("Error sending the cart", action.payload);
    });
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
