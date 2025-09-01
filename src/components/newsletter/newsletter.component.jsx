import styles from './newsletter.module.scss'
import Button from "../../shared/button/button.componet";
import {BUTTON_SIZE, BUTTON_TYPES,} from "../../shared/button/core/button-types.constant";
const Newsletter = () => {
    return (
        <section className={styles.mainContainer}>
            <article className={styles.article}>
                <h2>Subcribe to our Newsletter</h2>
                <p>Subscribe for Updates: Stay informed about the latest investor updates, financial results, and announcements by subscribing to our newsletter.</p>
            </article>
            <div className={styles.form}>
                <input type="text" placeholder="Your Email"/>
                <Button title="Subcribe" size={BUTTON_SIZE.extraLarge} type={BUTTON_TYPES.fill}/>
            </div>
            <article>
                <h3>Email Address</h3>
                <div className={styles.line}></div>
                <h3>wingmandepot@gmail.com</h3>
                <p>Assistance hours:</p>
                <p>Monday - Friday 6 am to 8 pm EST</p>
            </article>
        </section>
    )
}
export default Newsletter