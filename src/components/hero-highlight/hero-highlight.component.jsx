import styles from "./hero-highlight.module.scss";
import { ShopNowBtn } from "../shop-now-btn/shop-now-btn.component";

const HeroHighlight = () => {
  return (
    <article className={styles.container}>
      <section className={styles.intro}>
        <section   className={styles.textInfo}>
          <p>American Leader in Customize Flight Gears</p>
          <h1>The Wingman Depot</h1>
          <p>Created to change everything for the better. For war-fighters!</p>
        </section>
        <ShopNowBtn />
      </section>
      <img src="/pilot.png" alt="pilot" />
    </article>
  );
};

export default HeroHighlight;
