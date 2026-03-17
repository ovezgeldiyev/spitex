import React from "react";
import styles from "../team.module.scss";
import { globeIcon, linkedin, twitter } from "@/constants/SVG";
import { expertsList, nursesList } from "@/constants/modul";
import classNames from "classnames";

const TeamSec = () => {
  return (
    <section className={classNames(styles["team"], styles["big"])}>
      <div className="auto__container sm">
        <div className={styles["team__inner"]}>
          <div className={styles["team__inner-content"]}>
            <div className={styles["team__inner-top"]}>
              <h4 className="sm">Führungskräfte & klinische Experten</h4>
            </div>
            <div className={styles["team__inner-row"]}>
              {expertsList.map((item, index) => {
                return <TeamItem itemData={item} key={index} />;
              })}
            </div>
          </div>
          <div className={styles["team__inner-content"]}>
            <div className={styles["team__inner-top"]}>
              <h4 className="sm">Unser Pflegeteam</h4>
            </div>
            <div className={styles["team__inner-row"]}>
              {nursesList.map((item, index) => {
                return <TeamItem itemData={item} key={index} />;
              })}
            </div>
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
export default TeamSec;
