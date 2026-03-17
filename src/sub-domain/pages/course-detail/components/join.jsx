import React from "react";
import styles from "../course-detail.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const Join = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["join"]}>
      <div className="auto__container sm">
        <div className={styles["join__inner"]}>
          <h4 className="sm">Bereit zur Anmeldung?</h4>
          <CustomButton
            aria-label="Link"
            title="Jetzt anmelden"
            styleType="dark"
            onClick={() => navigate("/sub/course-form")}
          />
        </div>
      </div>
    </section>
  );
};

export default Join;
