import React from "react";
import styles from "../about.module.scss";
import shape from "@/assets/images/history/shape.svg";
const History = () => {
  return (
    <section className={styles["history"]}>
      <div className="auto__container sm">
        <div className={styles["history__inner"]}>
          <div className={styles["history__inner-title"]}>
            <h6 className="sup">UNSERE GESCHICHTE</h6>
            <h2 className="sm">Wir begleiten Sie – von Anfang an, jeden Tag</h2>
          </div>
          <div className={styles["history__inner-content"]}>
            <span>
              <img src={shape} alt="shape" />
            </span>
            <p>
              Wir wissen, dass jeder Mensch eine würdevolle, mitfühlende Pflege
              an dem Ort verdient, den er Zuhause nennt. Wir begleiten Sie
              kontinuierlich, respektvoll und professionell mit Menschlichkeit,
              die spürbar ist. Es ist uns wichtig, dass Sie die Pflege
              selbstbestimmt mitgestalten können und wir Ihnen dabei
              verantwortungsbewusst zur Seite stehen. Wir sind stolz darauf, die
              Region Zürich Stadt und angrenzende Gemeinden mit unserem Team zu
              bedienen, welches unsere Werte teilt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
