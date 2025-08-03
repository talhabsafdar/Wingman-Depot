import ReviewRating from "../review-rating/review-rating.component";

import styles from "./reviews.module.scss";

function Reviews() {
  return (
    <article className={styles.wrapper}>
      <h3 className={styles.heading}>Reviews</h3>
      <ReviewRating />
      <section className={styles.comment_input__contianer}>
        <input
          className={styles.comment_input}
          type="text"
          placeholder="Leave Comment"
        />
      </section>
    </article>
  );
}

export default Reviews;
