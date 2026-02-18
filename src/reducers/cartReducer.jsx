export const cartReducer = (state, { type, payload }) => {
    switch (type) {
        case 'Add_To_Cart':
            return {
                ...state,
                cart: [...state.cart, { ...payload.product, quantity: 1 }]
            }
        case 'Remove_From_Cart':
            return {
                ...state,
                cart: state.cart.filter(product => product.id !== payload.product.id)
            }
        case 'Increase_Quantity':
            return {
                ...state,
                cart: state.cart.map(product =>
                    product.id === payload.product.id
                        ? { ...product, quantity: product.quantity + 1 }
                        : product
                )
            }
        case 'Decrease_Quantity':
            return {
                ...state,
                cart: state.cart.map(product =>
                    product.id === payload.product.id
                        ? { ...product, quantity: product.quantity - 1 }
                        : product
                ).filter(product => product.quantity > 0)
            }
        case 'Add_To_Wishlist':
            return {
                ...state,
                wishlist: [...state.wishlist, payload.product]
            }
        case 'Remove_From_Wishlist':
            return {
                ...state,
                wishlist: state.wishlist.filter(product => product.id !== payload.product.id)
            }
        default:
            return state
    }
}