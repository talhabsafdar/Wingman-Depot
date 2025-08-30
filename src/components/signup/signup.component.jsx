import styles from "./signup.module.scss";
import Picture from "../../assets/auth/Signup.png";
import GoogleIcon from "../../assets/auth/GoogleIcon.svg";
import Button from "../../shared/button/button.componet";
import {
  BUTTON_SIZE,
  BUTTON_TYPES,
} from "../../shared/button/core/button-types.constant";
const Signup = () => {
  return (
    <section className={styles.mainContainer}>
      <img src={Picture} alt="Pilot" className={styles.image} />
      <div>
        <h1>Customize Your Gears</h1>
        <div className={styles.form}>
          <h3>Create Account</h3>
          <button className={styles.googleBtn}>
            <img src={GoogleIcon} alt="" />
            Sign up with Google
          </button>
          <div className={styles.or}>
            <div className={styles.line}></div>
            <p>OR</p>
            <div className={styles.line}></div>
          </div>
          <div className={styles.textInputs}>
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
          </div>
            <input type="text" placeholder="Email Address" />
            <input type="text" placeholder="Phone Number" />
          <div className={styles.textInputs}>
            <input type="text" placeholder="Password" />
            <input type="text" placeholder="Confirm Password" />
          </div>
          <div className={styles.buttons}>
            <Button
              title="Create Account"
              size={BUTTON_SIZE.checkoutSize}
              type={BUTTON_TYPES.fill}
            />
            <p>
              Already have an account? <a href="">Login</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Signup;
