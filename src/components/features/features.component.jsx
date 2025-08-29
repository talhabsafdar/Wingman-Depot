import styles from "./features.module.scss"
import Quality from '../../assets/Quality.svg'
import Warrenty from '../../assets/Warrenty.svg'
import Shipping from '../../assets/Shipping.svg'
import Payments from '../../assets/Payments.svg'


const Feature = () => {
    return (
        <section className={styles.container}>
            <div className={styles.flex}>
                <img src={Quality} alt="Quality" />
                <div>
                    <h4>600D Nylon</h4>
                    <p>Highest quality gears</p>
                </div>
            </div>
            <div className={styles.flex}>
                <img src={Warrenty} alt="Warrenty" />
                <div>
                    <h4>Conditional Warrenty </h4>
                    <p>12-month warranty.</p>
                </div>
            </div>
            <div className={styles.flex}>
                <img src={Shipping} alt="Shipping" />
                <div>
                    <h4>Worldwide Shipping</h4>
                    <p>Using USPS, DHL or FedEx</p>
                </div>
            </div>
            <div className={styles.flex}>
                <img src={Payments} alt="Payments" />
                <div>
                    <h4>Secure Payments</h4>
                    <p>We currently accept payments via PayPal.</p>
                </div>
            </div>
        </section>
    )
}

export default Feature