import CheckoutSummary from '../../components/checkout-summary/checkout-summary.component'
import styles from './checkout.module.scss'
const Checkout = () => {
    return (
        <section className={styles.mainContainer}>
            <CheckoutSummary />
        </section>
    )
}

export default Checkout