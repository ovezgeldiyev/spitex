import React from "react";
import styles from "../about.module.scss";
import banner from "@/assets/images/special/banner.webp";
import shape1 from "@/assets/images/special/shape-1.svg";
import shape2 from "@/assets/images/special/shape-2.svg";
import { bulletStar } from "@/constants/SVG";
import { specialList } from "@/constants/modul";

const Special = () => {
  return (
    <section className={styles["special"]}>
      <div className="auto__container sm">
        <div className={styles["special__inner"]}>
          <div className={styles["specialBanner"]}>
            <div className={styles["specialBanner__inner"]}>
              <img src={banner} alt="banner" />
            </div>
            <span className={styles["left"]}>
              <img src={shape1} alt="shape" />
            </span>
            <span className={styles["right"]}>
              <img src={shape2} alt="shape" />
            </span>
          </div>
          <div className={styles["specialContent"]}>
            <h2>Was uns ausmacht</h2>
            <div className={styles["specialContent__col"]}>
              {specialList.map((item, index) => {
                return <SpecialItem itemData={item} key={index} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
const SpecialItem = ({ itemData }) => {
  return (
    <div className={styles["specialItem"]}>
      <div className={styles["specialItem__title"]}>
        {bulletStar}
        <h5>{itemData.title}</h5>
      </div>
      <p>{itemData.text}</p>
    </div>
  );
};
export default Special;
