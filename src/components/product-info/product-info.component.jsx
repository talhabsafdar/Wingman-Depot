import styles from "./product-info.module.scss";

function ProductInfo() {
  return (
    <article>
      <section className={styles.image_section}>
        <div className={styles.image_div}>
          <div>
            <img src="/image 57.svg" alt="image" />
          </div>
          <div>
            <img src="/image 61.svg" alt="image" />
          </div>
          <div>
            <img src="/image 62.svg" alt="image" />
          </div>
          <div>
            <img src="/image 63.svg" alt="image" />
          </div>
        </div>
        <div>
          <img src="/image_center.svg" alt="image" />
        </div>
        <article className={styles.artical_info}>
          <div>
            <h1 className={styles.name}> JHMCS Visor Cover</h1>
          </div>
          <div>
            <h1 className={styles.price}>$45</h1>
          </div>
          <div className={styles.button}></div>
          <div>
            <h5 className={styles.contact_info}>
              For custom designs and mockups, please contact us via Instagram
              at wingmandepot or email us directly at wingmandepot@gmail.com
            </h5>
          </div>
          <div></div>
          <div className={styles.contact_container}>
            <div>
              <img src="/delivery.svg" alt="Delivery icon" />
            </div>
            <div className={styles.delivery_container}>
              <h5 className={styles.delivery_info1}> Free Delivery</h5>
              <h5 className={styles.delivery_info}>3-4 weeks</h5>
            </div>
            <div>
              <img src="/stock.svg" alt="stock icon" />
            </div>
            <div>
              <h5 className={styles.delivery_info1}>In Stock</h5>
              <h5 className={styles.delivery_info}>Today</h5>
            </div>
            <div>
              <img src="/guaranteed.svg" alt="guaranteed" />
            </div>
            <div>
              <h5 className={styles.delivery_info1}>Guaranteed</h5>
              <h5 className={styles.delivery_info}>1 year</h5>
            </div>
          </div>
        </article>
      </section>
    </article>
  );
}

export default ProductInfo;
