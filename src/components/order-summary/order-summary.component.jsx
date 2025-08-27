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
                <div className={styles.item}>
                    <p>5x Helmet Bag</p>
                    <p>$2347</p>
                </div>
                <div className={styles.tax}>
                    <p>Estimated Tax</p>
                    <p>$50</p>
                </div>
                <div className={styles.tax}>
                    <p>Estimated shipping & Handling</p>
                    <p>$29</p>
                </div>
                <div className={styles.total}>
                    <p>Total</p>
                    <p>$2426</p>
                </div>
                <Button title="Shop Now" size={BUTTON_SIZE.checkoutSize} type={BUTTON_TYPES.fill} onClick={()=>navigate("/checkout")}/>
            </div>
        </section>
    )
}

export default OrderSummary;