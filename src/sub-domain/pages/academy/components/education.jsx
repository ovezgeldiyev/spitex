import React from "react";
import styles from "../academy.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import banner from "@/assets/images/academy/education.webp";
import shape from "@/assets/images/academy/shape-1.svg";

const Education = () => {
  return (
    <section className={styles["edu"]}>
      <div className="auto__container">
        <div className={styles["edu__inner"]}>
          <div className={styles["eduContent"]}>
            <div className={styles["eduContent__inner"]}>
              <h6 className="title">Bildung</h6>
              <h1 className="sm">
                Kolibri Care Academy <br />
                Vielfalt lehren, Vielfalt pflegen
              </h1>
              <p>
                Wir möchten Auszubildenden die Chance geben, den Pflegeberuf
                kennen zu lernen und den ersten Schritt Richtung professioneller
                Pflege mit uns gemeinsam zu gehen.
              </p>
              <CustomButton
                aria-label="Link"
                title="Entdecken Sie unsere Kurse"
                styleType="dark"
                onClick={() => navigate("/")}
              />
            </div>
          </div>
          <div className={styles["eduBanner"]}>
            <div className={styles["eduBanner__shape"]}>
              <img src={shape} alt="shape" />
            </div>
            <div className={styles["eduBanner__inner"]}>
              <img src={banner} alt="banner" />
            </div>
            <div className={styles["eduBanner__row"]}>
              <div className={styles["eduBanner__item"]}>
                <span></span>
                <p>Vielfalt lehren - Vielfalt pflegen</p>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
