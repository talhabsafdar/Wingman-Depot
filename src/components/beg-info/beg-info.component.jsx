import styles from "./beg-info.module.scss";

function BegInfo() {
  return (
    <article className={styles.feature}>
      

      <div className={styles.feature_left}>
        <img  src="/bg.svg" alt="" className={styles.bags_base} />
              <img src="/beg-img.svg" alt="Beg image" className={styles.bag_overlay} />
              <img src="/points.svg" alt="" className={styles.points} />
          </div>
      <div className={styles.feature_right}>
        
        <h2 className={styles.logo_name}>Wingman</h2>
        <p className={styles.lead}>
          From design assistance to getting visors delivered right to your
          squadron- we’ve got you all covered whether you’re new to the squadron or your old gear needs an upgrade! We’re your go-to WINGMAN!
        </p>
        <p className={styles.small}>
          For custom inquiries, email us at{" "}
          <strong >wingmandepot@gmail.com</strong>
        </p>
      </div>
    </article>
  );
}

export default BegInfo;
