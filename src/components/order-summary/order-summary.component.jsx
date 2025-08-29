import styles from './order-summary.module.scss';
import Button from '../../shared/button/button.componet'
import { BUTTON_SIZE, BUTTON_TYPES } from '../../shared/button/core/button-types.constant';
import { useNavigate } from 'react-router-dom';
const OrderSummary = () => {
    const navigate = useNavigate();
    return (
        <section className={styles.mainContainer}>
            <h2>Order Summary</h2>
            <div>
                <div className={styles.PromoCode}>
                    <p>Discount Code (If any)</p>
                    <input type="text" placeholder='Code' />
                </div>
                <div className={styles.item}>
                    <p>5x Helmet Bag</p>
                    <p>$2347</p>
                </div>
                <div className={styles.tax}>
                    <p>Shipping</p>
                    <p>$29</p>
                </div>
                <div className={styles.total}>
                    <p>Total</p>
                    <p>$2426</p>
                </div>
                <Button title="Checkout" size={BUTTON_SIZE.checkoutSize} type={BUTTON_TYPES.fill} onClick={()=>navigate("/checkout")}/>
            </div>
        </section>
    )
}

export default OrderSummary;