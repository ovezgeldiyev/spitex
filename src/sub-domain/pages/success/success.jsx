import React from "react";
import styles from "./success.module.scss";
import { successIcon } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["success"]}>
      <div className="auto__container">
        <div className={styles["success__inner"]}>
          <div className={styles["success__inner-icon"]}>{successIcon}</div>
          <h4>Antrag eingereicht!</h4>
          <p>
            Wir haben Ihre Einreichung erhalten und werden uns innerhalb von 2
            Werktagen bei Ihnen melden.
          </p>
          <CustomButton
            aria-label="Link"
            title="Schließen"
            styleType="dark"
            onClick={() => navigate("/sub")}
          />
        </div>
      </div>
    </section>
  );
};

export default Success;
