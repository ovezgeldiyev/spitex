import React from "react";
import styles from "../home.module.scss";
import { servicesList } from "@/constants/modul";
import { bulletStar } from "@/constants/SVG";

const Services = () => {
  return (
    <section className={styles["services"]}>
      <div className="auto__container">
        <div className={styles["services__inner"]}>
          <div className={styles["services__inner-title"]}>
            <h6 className="sup">Was wir tun</h6>
            <h2>Unsere Leistungen</h2>
          </div>
          <div className={styles["services__inner-row"]}>
            {servicesList.map((item, index) => {
              return <ServicesItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const ServicesItem = ({ itemData }) => {
  const list = itemData.list || [];
  const mid = itemData.splitIndex
    ? itemData.splitIndex
    : Math.ceil(list.length / 2);
  const leftList = list.slice(0, mid);
  const rightList = list.slice(mid);

  return (
    <div className={styles["servicesItem"]}>
      <div className={styles["servicesItem__icon"]}>
        <img src={itemData.icon} alt="icon" />
      </div>

      <div className={styles["servicesItem__content"]}>
        <h5>{itemData.title}</h5>
        <p>{itemData.text}</p>

        {list.length > 0 && (
          <div className={styles["servicesItem__row"]}>
            <ul>
              {leftList.map((li, index) => (
                <li key={li.id || index}>
                  {" "}
                  {bulletStar} <p>{li.text}</p>{" "}
                </li>
              ))}
            </ul>
            <ul>
              {rightList.map((li, index) => (
                <li key={li.id || index}>
                  {bulletStar} <p>{li.text}</p>{" "}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
export default Services;
