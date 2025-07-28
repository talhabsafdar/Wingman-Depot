import styles from "./hero-highlight.module.scss";
import { ShopNowBtn } from "../shop-now-btn/shop-now-btn.component";

const HeroHighlight = () => {
  return (
    <section className={styles.container}>
      <section className={styles.intro}>
        <article>
          <p>American Leader in Customize Flight Gears</p>
          <h1>The Wingman Depot</h1>
          <p>Created to change everything for the better. For war-fighters!</p>
        </article>
        <ShopNowBtn />
      </section>
      <img src="/pilot.png" alt="pilot" />
    </section>
  );
};

export default HeroHighlight;
