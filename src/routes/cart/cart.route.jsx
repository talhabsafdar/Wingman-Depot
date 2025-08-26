import CartContact from "../../components/cart-contact/cart-contact.component";
import CartDelivery from "../../components/cart-delivery/cart-delivery.component";
import OrderSummary from "../../components/order-summary/order-summary.component";
import styles from "./cart.module.scss";
const Cart = () => {
  return (
    <section className={styles.mainContainer}>
      <div className={styles.form}>
        <CartContact />
        <CartDelivery />
      </div>
      <OrderSummary />
    </section>
  );
};

export default Cart;
