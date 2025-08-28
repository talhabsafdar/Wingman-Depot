import styles from './about.module.scss';
import About1 from '../../assets/About1.png';
import About2 from '../../assets/About2.png';

const About = () => {
    return (
        <section className={styles.about}>
            <article>
                <div>
                <h1>Who We Are</h1>
                <h2>Veteran Owned</h2>
                <p>Founder Austin "Bambi" Nelson, a former combat pilot from Demarest, New Jersey, and a graduate of the United States Naval Academy with degrees in Aerospace and Spanish. I excelled in F-18 pilot training, earning awards like Distinguished Graduate and Top Gun.</p>
                <p> From 2008 to 2019, I served at Iraq and Afghanistan, where I earned the callsign Bambi Killer. After transitioning from the Hornets to the F-35, I was stationed at Naval Air Station Fallon. I flew both aircraft during combat deployments in the Middle East and participated in worldwide exercises.</p>
                </div>
                <img src={About1} alt="Jet" />
            </article>
            <article>
                <div>
                <h1>Why Us</h1>
                <h2>Been there</h2>
                <p>We're real-life fighter pilots with total experience of 6 decades. There is no one better than us who can understand your ideas which aligns to Squadrons.</p>
                <p>Currently, At Wingman Depot, we are committed to excellence. We source only the highest quality materials and manufacture state of the air flight gears to ensure our products stand the test of time. Passionate about both community and aviation, We’ ve engaged with over 200+ pilots and make sure that their aesthetics are all maxed up.</p>
                </div>
                <img src={About2} alt="Pilots" />
            </article>
        </section>
    )
}

export default About;