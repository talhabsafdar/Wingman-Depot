import styles from "./cart-contact.module.scss";
import { Link } from "react-router-dom";
const CartContact = () => {
  return (
    <section className={styles.mainContainer}>
      <h2>Shoping Cart</h2>
      <div>
        <div className={styles.contactHeading}>
          <h1>Contact</h1>
          <p>
            Have an account? <Link>Create Account</Link>
          </p>
        </div>
        <input type="text" placeholder="Email Address"/>
      </div>
    </section>
  );
};
export default CartContact;
