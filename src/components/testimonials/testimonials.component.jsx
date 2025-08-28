import styles from "./testimonials.module.scss";
import Star from "../../assets/Star.svg";
import Tick from "../../assets/Tick.svg";
const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <h1>Testimonials</h1>
      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.flex_row}>
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
          </div>
          <div className={styles.flex_row}>
            <h2>Sarah M.</h2>
            <img src={Tick} alt="Tick" />
          </div>
          <p>
            "I'm blown away by the quality and style of the clothes I received
            from Shop.co. From casual wear to elegant dresses, every piece I've
            bought has exceeded my expectations.”
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.flex_row}>
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
          </div>
          <div className={styles.flex_row}>
            <h2>Sarah M.</h2>
            <img src={Tick} alt="Tick" />
          </div>
          <p>
            "I'm blown away by the quality and style of the clothes I received
            from Shop.co. From casual wear to elegant dresses, every piece I've
            bought has exceeded my expectations.”
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.flex_row}>
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
          </div>
          <div className={styles.flex_row}>
            <h2>Sarah M.</h2>
            <img src={Tick} alt="Tick" />
          </div>
          <p>
            "I'm blown away by the quality and style of the clothes I received
            from Shop.co. From casual wear to elegant dresses, every piece I've
            bought has exceeded my expectations.”
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.flex_row}>
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
            <img src={Star} alt="Star" />
          </div>
          <div className={styles.flex_row}>
            <h2>Sarah M.</h2>
            <img src={Tick} alt="Tick" />
          </div>
          <p>
            "I'm blown away by the quality and style of the clothes I received
            from Shop.co. From casual wear to elegant dresses, every piece I've
            bought has exceeded my expectations.”
          </p>
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
