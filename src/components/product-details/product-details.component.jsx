import styles from './product-details.module.scss'
const ProductDetails = () => {
    return(
        <article className={styles.mainContainer}>
        <section className={styles.details}>
            <div className={styles.detsilsText}>
            <h1>Details</h1>
            <p>We're proud to deliver not only on time but with the highest quality—ensuring that every detail and stitch meets the standard.</p>
            </div>
            <div className={styles.whyUs}>
                <h2>Why us?</h2>
                <ul>
                    <li>Premium Leather</li>
                    <li>Almost every colour available</li>
                    <li>Fully customisable in small details</li>
                    <li>High-quality finishing</li>
                    <li>Personalised all-sign, squadrons logo's and custom embroidery designs</li>
                    <li>Worldwide Shipping</li>
                </ul>
            </div>
        </section>
        </article>
    )
}

export default ProductDetails