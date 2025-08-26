import { Link } from "react-router-dom";
import styles from "./region-section-icons.module.scss";

const REGION_ICONS = [
  {
    name: "United States",
    src: "/phones.svg",
    alt: "phone icon",
  },
  {
    name: "APO/FPO",
    src: "smartWatches.svg",
    alt: "smart watch",
  },
  {
    name: "Europe",
    src: "cameras.svg",
    alt: "camera icon",
  },
  {
    name: "Middle East",
    src: "headphones.svg",
    alt: "headphone",
  },
  {
    name: "Asia",
    src: "computers.svg",
    alt: "computer",
  },
  {
    name: "Australia",
    src: "gaming.svg",
    alt: "game",
  },
];

function RegionSectionIcons() {
  return (
    <section className={styles.region_icon}>
      {REGION_ICONS.map((item) => (
        <Link to='/' key={item.name} className={styles.icon_box}>
          <img src={item.src} alt={item.alt} />
          <h5 className={styles.box_text}>{item.name}</h5>
        </Link>
      ))}
    </section>
  );
}
export default RegionSectionIcons;
