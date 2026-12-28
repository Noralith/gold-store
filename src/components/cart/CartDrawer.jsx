import { useEffect, useRef } from 'react'
import CartContent from './CartContent.jsx'
import '../../styles/checkout.css'

export default function CartDrawer({ onClose }) {
  const ref = useRef(null)
  useEffect(()=>{
    const dialog = ref.current
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow='hidden'
    if (dialog && !dialog.open) dialog.showModal()
    return ()=>{
      document.body.style.overflow=oldOverflow
      if (dialog?.open) dialog.close()
    }
  },[])
  return (
    <dialog ref={ref} className="gs-cart-drawer" aria-labelledby="gs-drawer-title"
      onCancel={event=>{event.preventDefault();onClose()}}
      onClick={event=>{if(event.target===event.currentTarget) onClose()}}>
      <CartContent drawer onClose={onClose}/>
    </dialog>
  )
}
