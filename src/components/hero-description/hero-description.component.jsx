import Button from '../../shared/button/button.componet';
import { BUTTON_SIZE, BUTTON_TYPES } from '../../shared/button/core/button-types.constant';
import styles from './hero-description.module.scss';
const HeroDescription = () => {
    return (
        // main
        <section className={styles.container}>
            {/* Left Section */}
            <section className={styles.box}>
                {/* <p>Left</p> */}
                <section className={`${styles.box} ${styles.leftUp} ${styles.flexAlignCenter}`} style={{ backgroundColor: 'transparent' }}>
                    <img src="/bag.png" alt="bag" />
                    <section>
                    <h2>Wingman Bag</h2>
                    <p>Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your PlayStation experience.</p>
                    </section>
                </section>
                <section className={styles.container}>
                    {/* <p>Left Down</p> */}
                    <section className={`${styles.box} ${styles.leftDown} ${styles.flexAlignCenter} ${styles.leftDownLeft}`}>
                        <img src="/VisorCover.png" alt="Visor Cover" />
                        <section>
                        <h3>HMIT/JHMCS <br/><span>Visor Cover</span></h3>
                        <p>Computational audio. Listen, it's powerful</p>
                        </section>
                    </section>
                    <section className={`${styles.box} ${styles.leftDown} ${styles.flexAlignCenter} ${styles.leftDownRight}`}>
                        <img src="/tshirt.png" alt="tshirt" />
                        <section>
                        <h3>Flight Suit<br/><span>Crew-neck Tee’s</span></h3>
                        <p>An immersive way to experience entertainment</p>
                        </section>
                    </section>
                </section>
            </section>
            {/* Right Section */}
            <section className={`${styles.box} ${styles.right} ${styles.flexAlignCenter}`}>
                <section>
                    <h2>F-35 Helmet <span>Visor Cover</span></h2>
                    <p>The new 15‑inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.</p>
                    {/* TODO: ONCLICK FUNCTION TO BE ADDED*/}
                    <Button title="Shop Now" size={BUTTON_SIZE.medium} type={BUTTON_TYPES.transparent_black}/>
                </section>
                <img src="/MacBook.png" alt="Visor Cover"/>
            </section>
        </section>
    )
}

export default HeroDescription