import styles from "./review-rating.module.scss";

function ReviewRating() {
  return (
    <section className={styles.wrapper}>
      <section className={styles.rating_number__container}>
        <h3 className={styles.rating_number__heading}>5.0</h3>
        <p className={styles.rating_number__p}>of 13 reviews</p>
      </section>
      <section className={styles.rating_summary__container}>
        <div className={styles.rating_summary__container}>
          <p>Excellent</p>
          <div className={styles.rating_progress}>
            <div className={styles.rating_progress__done}></div>
          </div>
          <p>13</p>
        </div>
      </section>
    </section>
  );
}

export default ReviewRating;
