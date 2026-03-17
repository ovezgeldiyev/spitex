import React from "react";
import styles from "./intro.module.scss";
import classNames from "classnames";

const Intro = ({ title, subtitle, text, styleType }) => {
  return (
    <section
      className={classNames(styles["intro"], {
        [styles.light]: styleType === "light",
      })}
    >
      <div className="auto__container">
        <div className={styles["intro__inner"]}>
          <div className={styles["intro__inner-title"]}>
            {subtitle && <h6 className="title">{subtitle}</h6>}
            {title && <h1 className="sm">{title}</h1>}
            {text && <p>{text}</p>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
