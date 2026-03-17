import React from "react";
import styles from "../academy.module.scss";
import { applyList } from "@/constants/modul";

const Apply = () => {
  return (
    <section className={styles["apply"]}>
      <div className="auto__container">
        <div className={styles["apply__inner"]}>
          <div className={styles["apply__inner-title"]}>
            <h4 className="sm">Wer kann sich bewerben?</h4>
          </div>
          <div className={styles["apply__inner-row"]}>
            {applyList.map((item, index) => {
              return <ApplyItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const ApplyItem = ({ itemData }) => {
  return (
    <div className={styles["applyItem"]}>
      <div className={styles["applyItem__icon"]}>{itemData.icon}</div>
      <h5>{itemData.title}</h5>
      <p>{itemData.text}</p>
    </div>
  );
};
export default Apply;
