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
                    <article>
                    <h2>Wingman Bag</h2>
                    <p>Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your PlayStation experience.</p>
                    </article>
                </section>
                <section className={styles.container}>
                    {/* <p>Left Down</p> */}
                    <section className={`${styles.box} ${styles.leftDown} ${styles.flexAlignCenter}`} style={{ backgroundColor: '#EDEDED' }}>
                        <img src="/VisorCover.png" alt="Visor Cover" />
                        <article>
                        <h3>HMIT/JHMCS <br/><span>Visor Cover</span></h3>
                        <p>Computational audio. Listen, it's powerful</p>
                        </article>
                    </section>
                    <section className={`${styles.box} ${styles.leftDown} ${styles.flexAlignCenter}`} style={{ backgroundColor: '#353535', color: '#ffffff' }}>
                        <img src="/tshirt.png" alt="tshirt" />
                        <article>
                        <h3>Flight Suit<br/><span>Crew-neck Tee’s</span></h3>
                        <p>An immersive way to experience entertainment</p>
                        </article>
                    </section>
                </section>
            </section>
            {/* Right Section */}
            <section className={`${styles.box} ${styles.right} ${styles.flexAlignCenter}`} style={{ backgroundColor: '#EDEDED' }}>
                <article>
                    <h2>F-35 Helmet <span>Visor Cover</span></h2>
                    <p>The new 15‑inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.</p>
                </article>
                <img src="/MacBook.png" alt="Visor Cover"/>
            </section>
        </section>
    )
}

export default HeroDescription