import React from "react";
import styles from "../course-detail.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { calendarIcon, dataIcon, medalIcon } from "@/constants/SVG";
import { useNavigate } from "react-router-dom";

const Info = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["info"]}>
      <div className="auto__container">
        <div className={styles["info__inner"]}>
          <div className={styles["info__inner-title"]}>
            <h3>Palliative Care – Sterbende sicher begleiten</h3>
            <h5 className="sm">€2,300</h5>
          </div>
          <CustomButton
            aria-label="Link"
            title="Jetzt Bewerben"
            styleType="dark"
            onClick={() => navigate("/sub/course-form")}
          />
          <div className={styles["info__inner-row"]}>
            <div className={styles["infoTag"]}>
              {calendarIcon}
              <p>12 Wochen</p>
            </div>
            <div className={styles["infoTag"]}>
              {dataIcon}
              <p>Hybrid</p>
            </div>
            <div className={styles["infoTag"]}>
              {medalIcon}
              <p>Schweizerischer Berufsverband der Pflegefachleute</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Info;
