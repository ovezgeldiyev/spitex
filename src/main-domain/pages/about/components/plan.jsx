import React from "react";
import styles from "../about.module.scss";
import bg from "@/assets/images/plan/bg.webp";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const Plan = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["plan"]}>
      <div className="auto__container sm">
        <div className={styles["plan__inner"]}>
          <div className={styles["plan__inner-bg"]}>
            <img src={bg} alt="bg" />
          </div>
          <div className={styles["plan__inner-content"]}>
            <div className={styles["plan__inner-title"]}>
              <h2>Ihr Betreuungsteam wartet auf Sie</h2>
              <p className="big">
                Lassen Sie uns einen Pflegeplan entwerfen, der zu Ihrem Leben
                passt.
              </p>
            </div>
            <CustomButton
              aria-label="Link"
              title="KONTAKTIEREN SIE UNS"
              styleType="primary"
              onClick={() => navigate("/contact/")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plan;
