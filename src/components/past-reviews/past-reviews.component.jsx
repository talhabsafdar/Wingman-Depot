import { Rating } from 'react-simple-star-rating'

const PastReviews = () => {
  return (
    <section>
      <section>
        <img src='/cart.svg' alt='an icon' />
        <div>
          <div>
            <h3>name</h3>
            <p>date</p>
          </div>
          <Rating readonly allowFraction initialValue={4.4} size={25} />
        </div>
        <div>
          <p>here goes the text</p>
        </div>
      </section>
    </section>
  )
}

export default PastReviews
