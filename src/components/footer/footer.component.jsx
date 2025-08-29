import styles from "./footer.module.scss";
import Logo from "../../assets/LogoWhite.png";
import Insta from "../../assets/Insta.svg";
import Linkedin from "../../assets/Linkedin.svg";
import Youtube from "../../assets/Youtube.svg";
import Facebook from "../../assets/Facebook.svg";
const Footer = () => {
  return (
    <footer className={styles.mainContainer}>
      <div>
        <img src={Logo} alt="WingMan Logo" />
        <p>Made in USA</p>
        <p>SW Powder Spring, GA</p>
      </div>
      <p>Copyright © 2025 Wingman Depot . All Rights Reserved.</p>
      <div>
        <div className={styles.contactDetails}>
        <h3>Contact Us</h3>
        <p>Email: wingmandepo@gmail.com</p>
        <p>Phone: +1--</p>
        </div>
        <div className={styles.socials}>
            <img src={Insta} alt="Instagram" />
            <img src={Linkedin} alt="Linkedin" />
            <img src={Youtube} alt="Youtube" />
            <img src={Facebook} alt="Facebook" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
