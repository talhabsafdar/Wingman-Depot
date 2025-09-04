import styles from './product-card.module.scss'

const ProductCard = ({ product }) => {
  return (
    <div className={styles.card}>
      <div
        className={styles.image}
        style={{ backgroundImage: `url(${product.image})` }}
        aria-label={product.title}
      >
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.price}>${product.price}</p>
        <button className={styles.button}>Buy Now</button>
      </div>
    </div>
  )
}

export default ProductCard
