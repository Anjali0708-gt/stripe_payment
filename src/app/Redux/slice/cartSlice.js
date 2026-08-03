import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	cartItems: [],
};

const cartSlice = createSlice({
	name: "cart",
	initialState,
	reducers: {
		addToCart(state, action) {
			const product = action.payload;
			const existing = state.cartItems.find((item) => item.id === product.id);
			if (existing) {
				existing.quantity += 1;
			} else {
				state.cartItems.push({ ...product, quantity: 1 });
			}
		},
		removeFromCart(state, action) {
			const id = action.payload;
			state.cartItems = state.cartItems.filter((item) => item.id !== id);
		},
		decreaseQuantity(state, action) {
			const id = action.payload;
			const existing = state.cartItems.find((item) => item.id === id);
			if (existing) {
				if (existing.quantity > 1) existing.quantity -= 1;
				else state.cartItems = state.cartItems.filter((i) => i.id !== id);
			}
		},
		clearCart(state) {
			state.cartItems = [];
		},
	},
});

export const { addToCart, removeFromCart, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

