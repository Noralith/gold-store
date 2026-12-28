import { createContext, useContext } from 'react'

export const CartDrawerContext = createContext(()=>{})
export default function useCartDrawer() { return useContext(CartDrawerContext) }
