import React from "react";
import styles from "../about.module.scss";
import bg from "@/assets/images/intro/bg.webp";
import { heartEmoji } from "@/constants/SVG";

const Intro = () => {
  return (
    <section className={styles["intro"]}>
      <div className="auto__container sm">
        <div className={styles["intro__inner"]}>
          <div className={styles["intro__inner-title"]}>
            <h6 className="title">Über uns</h6>
            <h1 className="sm">Spitex Cura Mobile</h1>
            <p>Ihr Wohlbefinden unsere oberste Priorität</p>
          </div>
          <div className={styles["introBanner"]}>
            <div className={styles["introBanner__bg"]}>
              <img src={bg} alt="bg" />
            </div>
            <div className={styles["introBanner__row"]}>
              <div className={styles["introBanner__item"]}>
                <p>Pflege, die von Herzen kommt.</p>
                <span>{heartEmoji}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
