import { Rating } from 'react-simple-star-rating'

import styles from './review-rating.module.scss'

const TOTAL_REVIEWS = 20

const REVIEWS_ARRAY = [
  {
    name: 'Excellent',
    count: 10,
  },
  {
    name: 'Good',
    count: 4,
  },
  {
    name: 'Average',
    count: 3,
  },
  {
    name: 'Below Average',
    count: 2,
  },
  {
    name: 'Poor',
    count: 1,
  },
]

function ReviewRating() {
  return (
    <section className={styles.wrapper}>
      <section className={styles.rating_number__container}>
        <h3 className={styles.rating_number__heading}>5.0</h3>
        <p className={styles.rating_number__p}>of 13 reviews</p>
        <Rating readonly allowFraction initialValue={4.4} size={30} />
      </section>
      <section className={styles.rating_summary__container}>
        {REVIEWS_ARRAY.map(review => {
          return (
            <div className={styles.rating_summary__container_item}>
              <p className={styles.reating_summary__item_p}>{review.name}</p>
              <div className={styles.rating_progress}>
                <div
                  className={styles.rating_progress__done}
                  style={{
                    width: `${(review.count * 100) / TOTAL_REVIEWS}%`,
                  }}
                ></div>
              </div>
              <p>{review.count}</p>
            </div>
          )
        })}
      </section>
    </section>
  )
}

export default ReviewRating
