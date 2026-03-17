import React from "react";
import styles from "../home.module.scss";
import bg from "@/assets/images/focus/banner.webp";
import shape1 from "@/assets/images/focus/shape-1.svg";
import shape2 from "@/assets/images/focus/shape-2.svg";

import { useNavigate } from "react-router-dom";
import { CustomButton } from "@/components/custom-button/custom-button";

const Focus = () => {
  const navigate = useNavigate();
  return (
    <section className={styles["focus"]}>
      <div className="auto__container">
        <div className={styles["focus__inner"]}>
          <div className={styles["focusBanner"]}>
            <div className={styles["focusBanner__inner"]}>
              <img src={bg} alt="bg" />
            </div>
            <span className={styles["left"]}>
              <img src={shape1} alt="shape" />
            </span>
            <span className={styles["right"]}>
              <img src={shape2} alt="shape" />
            </span>
          </div>
          <div className={styles["focusContent"]}>
            <h6 className="sup">Über uns</h6>
            <h2>Sie stehen im Mittelpunkt</h2>
            <p>
              Alle unsere Dienstleistungen sind darauf ausgelegt, Ihre
              Bedürfnisse und täglichen Routinen in den Mittelpunkt zu stellen.
              Ihre Zufriedenheit und Sicherheit haben für uns oberste Priorität,
              weshalb wir das Konzept der bezugspflege einsetzen: In den meisten
              Fällen werden Sie von denselben vertrauten Spitex-Pflegekräften
              oder von einem gut koordinierten Team betreut. <br /> <br /> Wir
              freuen uns, Ihre Angehörigen auf Wunsch in alle Entscheidungen und
              deren Umsetzung einzubeziehen. Wir behandeln Sie und Ihre
              Angehörigen mit der Aufmerksamkeit und dem Respekt, den Sie
              verdienen.
            </p>
            <CustomButton
              aria-label="Link"
              title="MEHR ERFAHREN"
              styleType="solid"
              onClick={() => navigate("/about")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Focus;
