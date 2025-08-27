import styles from './checkout-summary.module.scss'
import PayPal from '../../assets/PayPal.svg'

const CheckoutSummary = () => {
    return (
        <section className={styles.mainContainer}>
            <h1>Summary</h1>
            <div className={styles.itemBox}>
                <p>5x Helmet Bags</p>
                <p>$1399</p>
            </div>
            <div className={styles.itemBox}>
                <p>4x Visor Covers</p>
                <p>$549</p>
            </div>
            <div className={styles.itemBox}>
                <p>3x T-Shirts</p>
                <p>$399</p>
            </div>

            <div className={styles.addressBox}>
                <h3>Address</h3>
                <p>1131 Dusty Townline, Jacksonville, TX 40322</p>
            </div>

            <div className={styles.amountBox}>
                <div className={styles.amountItem}>
                    <h3>Subtotal</h3>
                    <h3>$2347</h3>
                </div>
                <div className={styles.amountItem}>
                    <p>Discount</p>
                    <p>-$50</p>
                </div>
                <div className={styles.amountItem}>
                    <p>Estimated shipping & Handling</p>
                    <p>$29</p>
                </div>
                <div className={styles.amountItem}>
                    <h3>Total</h3>
                    <h3>$2426</h3>
                </div>
            </div>
            <button>
                <p>Pay with</p>
                <img src={PayPal} alt="PayPal" />
            </button>
        </section>
    )
}
export default CheckoutSummary;