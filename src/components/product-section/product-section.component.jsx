import Button from "../../shared/button/button.componet";
import {
  BUTTON_SIZE,
  BUTTON_TYPES,
} from "../../shared/button/core/button-types.constant";
import styles from "./product-section.module.scss";

const PRODUCT_DETAILS = [
  {
    image: "/bag.svg",
    alt: "bag icon",
    name: "Wingman Flight Helmet Bag",
    price: "$95",
  },
  {
    image: "/suit.svg",
    alt: "suit icon",
    name: "Nomex Custom Flight Suit",
    price: "$240",
  },
  {
    image: "/visor_cover.svg",
    alt: "visor cover",
    name: "HGU-55P Visor Covers",
    price: "$35",
  },
  {
    image: "/hmit_visor_cover.svg",
    alt: "visor cover",
    name: "HMIT Visor Covers",
    price: "$45",
  },
  {
    image: "/jhmcs_visor_cover.svg",
    alt: "visor cover icon",
    name: "JHMCS Visor Covers",
    price: "$45",
  },
  {
    image: "/f-35_visor_cover.svg",
    alt: "f-35 visor cover icon",
    name: "F-35 Visor Covers",
    price: "$65",
  },
  {
    image: "/crew_neck.svg",
    alt: "crew neck shirt icon",
    name: "Crew-Neck/Friday Tee’s",
    price: "$18.00",
  },
  {
    image: "/patches.svg",
    alt: "patches icon",
    name: "Patches",
    price: "$8.00",
  },
];

function ProductSection() {
  return (
    <article>
      <section className={styles.ProductContainer}>
        <section>
          <h5 className={styles.tag}>Our Products</h5>
        </section>

        <section className={styles.container}>
          {PRODUCT_DETAILS.map((item, index) => (
            <section key={index} className={styles.productCard}>
              <div className={styles.productImage}>
                <img src={item.image} alt={item.alt} />
              </div>
              <div>
                <h4>{item.name}</h4>
                <p>{item.price}</p>
              </div>
              <div>
                <Button
                  title={"View Details"}
                  type={BUTTON_TYPES.fill}
                  size={BUTTON_SIZE.medium}
                />
              </div>
            </section>
          ))}
        </section>
      </section>
    </article>
  );
}

export default ProductSection;
