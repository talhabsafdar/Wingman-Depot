import styles from './cart-delivery.module.scss';
const CartDelivery = () => {
    return (
    <section className={styles.mainContainer}>
        <h1>Delivery</h1>
        <div className={styles.name}>
            <input type="text" placeholder='First name'/>
            <input type="text" placeholder='Second name'/>
        </div>
        <input type="text" placeholder='Address'/>
        <div className={styles.city}>
            <input type="text" placeholder='City'/>
            <select name="" id="">
                <option value="">Country/Region</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="France">France</option>
            </select>
        </div>
    </section>
    )
}

export default CartDelivery;