import styles from "./signin.module.scss";
import Picture from "../../assets/auth/Signin.png";
import GoogleIcon from "../../assets/auth/GoogleIcon.svg";
import Button from "../../shared/button/button.componet";
import {
  BUTTON_SIZE,
  BUTTON_TYPES,
} from "../../shared/button/core/button-types.constant";
const Signin = () => {
  return (
    <section className={styles.mainContainer}>
      <img src={Picture} alt="Pilot" className={styles.image} />
      <div>
        <h1>Customize Your Gears</h1>
        <div className={styles.form}>
          <h3>Sign In To Wingman Depot</h3>
          <button className={styles.googleBtn}>
            <img src={GoogleIcon} alt="" />
            Sign up with Google
          </button>
          <div className={styles.or}>
            <div className={styles.line}></div>
            <p>OR</p>
            <div className={styles.line}></div>
          </div>
          <input type="text" placeholder="Email" />
          <input type="text" placeholder="Password" />
          <div className={styles.buttons}>
            <Button
              title="Sign In"
              size={BUTTON_SIZE.checkoutSize}
              type={BUTTON_TYPES.fill}
            />
            <Button
              title="Register Now"
              size={BUTTON_SIZE.checkoutSize}
              type={BUTTON_TYPES.transparent_black}
            />
            <a href="">Forget Password?</a>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Signin;
