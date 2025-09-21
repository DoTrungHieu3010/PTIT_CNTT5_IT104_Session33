export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const initialCart: CartItem[] = [];

export const cartReducer = (state = initialCart, action: any): CartItem[] => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.find((i) => i.id === action.payload.id);
      if (existing) {
        return state.map((i) =>
          i.id === action.payload.id
            ? { ...i, quantity: i.quantity + action.payload.quantity }
            : i
        );
      }
      return [
        ...state,
        { ...action.payload, quantity: Math.max(1, action.payload.quantity) },
      ];
    }

    case "REMOVE_FROM_CART": {
      return state.filter((i) => i.id !== action.payload);
    }

    case "UPDATE_QUANTITY": {
      return state.map((i) =>
        i.id === action.payload.id
          ? { ...i, quantity: Math.max(1, action.payload.quantity) }
          : i
      );
    }

    default:
      return state;
  }
};

export const addToCart = (item: CartItem) => ({
  type: "ADD_TO_CART",
  payload: item,
});

export const removeFromCart = (id: number) => ({
  type: "REMOVE_FROM_CART",
  payload: id,
});

export const updateQuantity = (id: number, quantity: number) => ({
  type: "UPDATE_QUANTITY",
  payload: { id, quantity },
});
