import RegionSectionIcons from "../../shared/region-section-icons/region-sections-icons.components";
import styles from "./region-section.module.scss";

function RegionSection() {
  return (
    <article className={styles.container}>
      <section className={styles.region_section}>
        <h3 className={styles.header}>Select Your Region</h3>
        <div>
          <img className={styles.icon} src="/arrow.svg" alt="arrow icon" />
          <img src="/arrow.svg" alt="arrow icon" />
        </div>
          </section>
          <section>
              <RegionSectionIcons/>
          </section>
    </article>
  );
}

export default RegionSection;
