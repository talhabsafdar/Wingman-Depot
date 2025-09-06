
import { useState } from "react";
import styles from "./product-info.module.scss";
import Button from "../../shared/button/button.componet";
import {
  BUTTON_SIZE,
  BUTTON_TYPES,
} from "../../shared/button/core/button-types.constant";

function ProductInfo() {
  const [quantity, setQuantity] = useState(1);
  const handleAdd = () => {
    setQuantity((prev) => prev + 1);
  };
  const handleSubstract = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };
  return (
    <article className={styles.mainContainer}>
      <section className={styles.image_section}>
        <div className={styles.image_div}>
          <div>
            <img src='/image 57.svg' alt='image' />
          </div>
          <div>
            <img src='/image 61.svg' alt='image' />
          </div>
          <div>
            <img src='/image 62.svg' alt='image' />
          </div>
          <div>
            <img src='/image 63.svg' alt='image' />
          </div>
        </div>
        <div>
          <img src='/image_center.svg' alt='image' />
        </div>
        <article className={styles.artical_info}>
          <div>
            <h1 className={styles.name}> JHMCS Visor Cover</h1>
          </div>
          <div>
            <h1 className={styles.price}>$45</h1>
          </div>
          <div className={styles.button}>
            <Button
              title="Replicate Existing"
              type={BUTTON_TYPES.transparent_black}
              size={BUTTON_SIZE.extraLarge}
            />
            <Button
              title="Design New"
              type={BUTTON_TYPES.transparent_black}
              size={BUTTON_SIZE.extraLarge}
            />
          </div>
          <div>
            <div className={styles.userData}>
              <div className={styles.RowOne}>
                <div className={styles.attachImg}>
                  <img src="/ImgIcon.svg" alt="" />
                  <div>
                    <p className={styles.lightText}>Existing Visor</p>
                    <p>Attach Image</p>
                  </div>
                </div>
                <div className={styles.attachImg}>
                  <img src="/ImgIcon.svg" alt="" />
                  <div>
                    <p className={styles.lightText}>Squadron/Unit</p>
                    <p>Attach Logo's</p>
                  </div>
                </div>
                <div className={styles.quantity}>
                  <button onClick={handleSubstract}>
                    <img src="/substract.svg" alt="" />
                  </button>
                  <p>{quantity}</p>
                  <button onClick={handleAdd}>
                    <img src="/add.svg" alt="" />
                  </button>
                </div>
              </div>
              <div className={styles.description}>
                <img src="/description.svg" alt="" />
                <input type="text" placeholder="Description" />
              </div>
            </div>
          </div>
          <div>
            <h5 className={styles.contact_info}>
              For custom designs and mockups, please contact us via Instagram at
              wingmandepot or email us directly at wingmandepot@gmail.com

              We have expertise of making custom HGU-55P, JHMCS, HMIT and F-35
              Visor Covers using premium leather for helmets. A distinctive
              touch to all Pilots and Squadrons willing to personalize their
              flight helmets.
            </h5>
          </div>
          <div className={styles.shopBtns}>
            <Button title="Add to Cart" type={BUTTON_TYPES.transparent_black} size={BUTTON_SIZE.checkoutSize}/>
            <Button title="Buy Now" type={BUTTON_TYPES.fill} size={BUTTON_SIZE.checkoutSize}/>
          </div>
          <div className={styles.contact_container}>
            <div>
              <img src='/delivery.svg' alt='Delivery icon' />
            </div>
            <div className={styles.delivery_container}>
              <h5 className={styles.delivery_info1}> Free Delivery</h5>
              <h5 className={styles.delivery_info}>3-4 weeks</h5>
            </div>
            <div>
              <img src='/stock.svg' alt='stock icon' />
            </div>
            <div>
              <h5 className={styles.delivery_info1}>In Stock</h5>
              <h5 className={styles.delivery_info}>Today</h5>
            </div>
            <div>
              <img src='/guaranteed.svg' alt='guaranteed' />
            </div>
            <div>
              <h5 className={styles.delivery_info1}>Guaranteed</h5>
              <h5 className={styles.delivery_info}>1 year</h5>
            </div>
          </div>
        </article>
      </section>
    </article>
  )
}

export default ProductInfo
