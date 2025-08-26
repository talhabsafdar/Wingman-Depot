import styles from "./banners.module.scss";
import {
  BUTTON_SIZE,
  BUTTON_TYPES,
} from "../../shared/button/core/button-types.constant";
import Button from "../../shared/button/button.componet";

const Banners = () => {
  return (
    <section className={styles.container}>
      <section className={`${styles.card} ${styles.white}`}>
        <img src="/banner1.png" alt="img" />
        <section className={`${styles.info}`}>
          <h2>
            PVC/Embroidery
            <br />
            <span>Patches</span>
          </h2>
          <p>
            iPad combines a magnificent 10.2-inch Retina display, incredible
            performance, multitasking and ease of use.
          </p>
          <Button
            title="Shop Now"
            size={BUTTON_SIZE.medium}
            type={BUTTON_TYPES.transparent_black}
          />
        </section>
      </section>
      
      <section className={`${styles.card} ${styles.offWhite}`}>
        <img src="/banner2.png" alt="img" />
        <section className={`${styles.info}`}>
          <h2>
            PVC/Embroidery
            <br />
            <span>Patches</span>
          </h2>
          <p>
            iPad combines a magnificent 10.2-inch Retina display, incredible
            performance, multitasking and ease of use.
          </p>
          <Button
            title="Shop Now"
            size={BUTTON_SIZE.medium}
            type={BUTTON_TYPES.transparent_black}
          />
        </section>
      </section>

      <section className={`${styles.card} ${styles.lightGray}`}>
        <img src="/banner3.png" alt="img" />
        <section className={`${styles.info}`}>
          <h2>
            PVC/Embroidery
            <br />
            <span>Patches</span>
          </h2>
          <p>
            iPad combines a magnificent 10.2-inch Retina display, incredible
            performance, multitasking and ease of use.
          </p>
          <Button
            title="Shop Now"
            size={BUTTON_SIZE.medium}
            type={BUTTON_TYPES.transparent_black}
          />
        </section>
      </section>

      <section className={`${styles.card} ${styles.darkGray}`}>
        <img src="/banner4.png" alt="img" />
        <section className={`${styles.info}`}>
          <h2>
            PVC/Embroidery
            <br />
            <span>Patches</span>
          </h2>
          <p>
            iPad combines a magnificent 10.2-inch Retina display, incredible
            performance, multitasking and ease of use.
          </p>
          <Button
            title="Shop Now"
            size={BUTTON_SIZE.medium}
            type={BUTTON_TYPES.transparent_white}
          />
        </section>
      </section>
    </section>
  );
};

export default Banners;
