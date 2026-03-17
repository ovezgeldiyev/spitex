import React from "react";
import styles from "../about.module.scss";
import { globeIcon, linkedin, twitter } from "@/constants/SVG";
import { teamList } from "@/constants/modul";

const Team = () => {
  return (
    <section className={styles["team"]}>
      <div className="auto__container sm">
        <div className={styles["team__inner"]}>
          <div className={styles["team__inner-title"]}>
            <h6 className="sup">Lernen Sie das Team kennen</h6>
            <h2>Ihr Betreuungsteam erwartet Sie</h2>
          </div>
          <div className={styles["team__inner-row"]}>
            {teamList.map((item, index) => {
              return <TeamItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const TeamItem = ({ itemData }) => {
  return (
    <div className={styles["teamItem"]}>
      <div className={styles["teamItem__image"]}>
        <img src={itemData.avatar} alt="avatar" />
      </div>
      <div className={styles["teamItem__content"]}>
        <h5>{itemData.name}</h5>
        <p>{itemData.job}</p>
        <div className={styles["teamItem__social"]}>
          <a href={itemData.linkedin} target="_blank" aria-label="Link">
            {linkedin}
          </a>
          <a href={itemData.twitter} target="_blank" aria-label="Link">
            {twitter}
          </a>
          <a href={itemData.globe} target="_blank" aria-label="Link">
            {globeIcon}
          </a>
        </div>
      </div>
    </div>
  );
};
export default Team;
