import React from "react";
import styles from "../home.module.scss";
import bg from "@/assets/images/join/bg.webp";
import { arrowRight } from "@/constants/SVG";

const Join = () => {
  return (
    <section className={styles["join"]}>
      <div className="auto__container">
        <div className={styles["join__inner"]}>
          <h2>Ready to Find Your Celebrant?</h2>
          <p>
            Tell us a few details and we’ll connect you with celebrants who
            match.
          </p>
          <a href="#" className={styles["planItem"]}>
            <div className={styles["planItem__image"]}>
              <img src={bg} alt="bg" />
            </div>
            <div className={styles["planItem__main"]}>
              <h6>How to Choose the Right Wedding Celebrant in Australia</h6>
              <span>{arrowRight}</span>
            </div>
            <div className={styles["planItem__content"]}>
              <div className={styles["planItem__title"]}>
                <h6>How to Choose the Right Wedding Celebrant in Australia</h6>
                <p>
                  Learn how to find the perfect wedding celebrant — from
                  personality and style to legal requirements. A must-read for
                  couples planning their big day.
                </p>
              </div>
              <div className={styles["planItem__foot"]}>
                <div className={styles["planItem__link"]}>Read More</div>
                <span>{arrowRight}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Join;
