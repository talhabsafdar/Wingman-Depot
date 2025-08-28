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
            <h2>Alex K.</h2>
            <img src={Tick} alt="Tick" />
          </div>
          <p>"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.”</p>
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
            <h2>James L.</h2>
            <img src={Tick} alt="Tick" />
          </div>
          <p>"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.”</p>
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
            <h2>James L.</h2>
            <img src={Tick} alt="Tick" />
          </div>
          <p>"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.”</p>
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
