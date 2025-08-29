import Button from "../../shared/button/button.componet";
import {
  BUTTON_SIZE,
  BUTTON_TYPES,
} from "../../shared/button/core/button-types.constant";
import styles from './get-in-touch.module.scss'
import Facebook from "../../assets/fb.svg";
import Instagram from "../../assets/ig.svg";
import Linkedin from "../../assets/in.svg";
const GetInTouch = () => {
  return (
    <section className={styles.main}>
      <div className={styles.form}>
        <div>
          <div>
            <h1>Get in touch with us.</h1>
            <h1>We're here to assist you.</h1>
          </div>
          <div className={styles.flexInput}>
            <input type="text" placeholder="Your Name" />
            <input type="text" placeholder="Your Email" />
          </div>
          <input type="text" placeholder="Message" />
        </div>
        <div className={styles.socials}>
          <img src={Facebook} alt="Facebook" />
          <img src={Instagram} alt="Instagram" />
          <img src={Linkedin} alt="Linkedin" />
        </div>
      </div>
      <Button
        title="Leave us a Message"
        size={BUTTON_SIZE.extraLarge}
        type={BUTTON_TYPES.fill}
      />
    </section>
  );
};
export default GetInTouch;
