import React from "react";
import styles from "../home.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import icon1 from "@/assets/images/mission/icons/1.webp";
import icon2 from "@/assets/images/mission/icons/2.webp";
import icon3 from "@/assets/images/mission/icons/3.webp";
import bg from "@/assets/images/mission/bg.webp";

const Mission = () => {
  return (
    <section className={styles["mission"]}>
      <div className="auto__container">
        <div className={styles["mission__inner"]}>
          <div className={styles["missionContent"]}>
            <div className={styles["missionContent__inner"]}>
              <h6 className="title">Unsere Mission</h6>
              <h1>Sei die Veränderung die Du in der Welt sehen möchtest.</h1>
              <p>
                Wir bei der Spitex Cura Mobile arbeiten mit höchstem Engagement,
                um Ihnen eine individuelle Betreuung zu Hause anzubieten. Wir
                passen unsere Dienstleistungen fortwährend an, um die Pflege
                nach den aktuellsten Standards und Ihren Wünschen zu gestalten.
              </p>
              <div className={styles["missionContent__buttons"]}>
                <CustomButton
                  aria-label="Link"
                  title="MEHR ERFAHREN"
                  styleType="primary"
                  onClick={() => navigate("/")}
                />
                <CustomButton
                  aria-label="Link"
                  title="OPAN ANMELDUNG"
                  styleType="secondary"
                  onClick={() => navigate("/")}
                />
              </div>
            </div>
          </div>
          <div className={styles["missionBanner"]}>
            <div className={styles["missionBanner__bg"]}>
              <img src={bg} alt="bg" />
            </div>
            <div className={styles["missionBanner__row"]}>
              <div className={styles["missionBanner__item"]}>
                <p>Geschichten erstellen </p>
                <span>
                  <img src={icon1} alt="icon" />
                </span>
              </div>
              <div className={styles["missionBanner__item"]}>
                <p>Toller Lebensstil</p>
                <span>
                  <img src={icon2} alt="icon" />
                </span>
              </div>
              <div className={styles["missionBanner__item"]}>
                <p>Für Ihre Bedürfnisse sorgen</p>
                <span>
                  <img src={icon3} alt="icon" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
