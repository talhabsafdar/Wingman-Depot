import Button from "../../shared/button/button.componet";
import { BUTTON_SIZE, BUTTON_TYPES } from "../../shared/button/core/button-types.constant";
import styles from "./hero-highlight.module.scss";


const HeroHighlight = () => {
  return (
    <article className={styles.container}>
      <section className={styles.intro}>
        <section   className={styles.textInfo}>
          <p>American Leader in Customize Flight Gears</p>
          <h1>The Wingman Depot</h1>
          <p>Created to change everything for the better. For war-fighters!</p>
        </section>
        {/* TODO: ONCLICK FUNCTION TO BE ADDED */}
        <Button title="Shop Now" size={BUTTON_SIZE.medium} type={BUTTON_TYPES.transparent_white}/>
      </section>
      <img src="/pilot.png" alt="pilot" />
    </article>
  );
};

export default HeroHighlight;
