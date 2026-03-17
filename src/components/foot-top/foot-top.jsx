import React from "react";
import styles from "./foot-top.module.scss";

const FootTop = () => {
  return (
    <div className={styles["foot"]}>
      <div className="auto__container">
        <div className={styles["foot__inner"]}>
          <h3>Kolibri Care Academy</h3>
          <p>Vielfalt lehren - Vielfalt pflegen</p>
        </div>
      </div>
    </div>
  );
};

export default FootTop;
