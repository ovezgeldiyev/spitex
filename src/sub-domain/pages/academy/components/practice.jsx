import React from "react";
import styles from "../academy.module.scss";
import banner from "@/assets/images/academy/practice.webp";

const Practice = () => {
  return (
    <section className={styles["practice"]}>
      <div className="auto__container">
        <div className={styles["practice__inner"]}>
          <div className={styles["practiceBanner"]}>
            <div className={styles["practiceBanner__inner"]}>
              <img src={banner} alt="banner" />
            </div>
          </div>
          <div className={styles["practiceContent"]}>
            <h6 className="sup">WARUM AN DER KOLIBRI CARE ACADEMY LERNEN</h6>
            <h2>Praxisnah lernen, von Menschen, die Pflege verstehen</h2>
            <p>
              Die Kolibri Care Academy steht gemäss dem Leitbild für Vielfalt
              und Respekt. Unsere Auszubildenen, Dozent*innen und zukünftige
              Patient*innen kommen aus unterschiedlichen Lebenswelten – wir
              unterstützen und lehren diese Vielfalt aktiv. <br /> <br />
              Bei den Unterrichtsinhalten achten wir auf höchste Qualität und
              geben die Inhalte handlungsorientiert und praxisnah weiter. Wir
              fördern die personale, fachlich-methodische, sozial-kommunikative
              und umsetzungsbezogene Kompetenz der Auszubildenden, in dem wir
              die Themenbereiche auf allen diesen Ebenen beleuchten. <br />{" "}
              <br />
              Es ist uns wichtig, die Academy ständig weiter zu entwickeln und
              das Angebot zu vergrössern, um langfristig ein stabiler Partner
              für die Ausbildung in der Pflege zu sein.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Practice;
