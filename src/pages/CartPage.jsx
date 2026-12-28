import Container from '../components/layout/Container.jsx'
import CartContent from '../components/cart/CartContent.jsx'
import '../styles/checkout.css'

export default function CartPage() {
  return <Container className="gs-cart-page"><div className="gs-cart-page-panel"><CartContent/></div></Container>
}
