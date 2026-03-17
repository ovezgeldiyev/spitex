import React from "react";
import styles from "../academy.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";
import { dataIcon } from "@/constants/SVG";
import { offersList } from "@/constants/modul";

const Offers = () => {
  return (
    <section className={styles["offers"]}>
      <div className="auto__container">
        <div className={styles["offers__inner"]}>
          <div className={styles["offers__inner-title"]}>
            <h6 className="sup">TRAINIEREN SIE MIT UNS</h6>
            <h2>Unsere Kursangebote</h2>
          </div>
          <div className={styles["offers__inner-col"]}>
            {offersList.map((item, index) => {
              return <OffersItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const OffersItem = ({ itemData }) => {
  const navigate = useNavigate();

  return (
    <div className={styles["offersItem"]}>
      <div className={styles["offersItem__content"]}>
        <h5>{itemData.title}</h5>
        <p>{itemData.text}</p>
      </div>
      <div className={styles["offersItem__type"]}>
        {dataIcon}
        <p>{itemData.type}</p>
      </div>
      <div className={styles["offersItem__price"]}>{itemData.price}</div>
      <div className={styles["offersItem__foot"]}>
        <CustomButton
          aria-label="Link"
          title="Mehr Erfahren"
          styleType="dark"
          onClick={() => navigate(itemData.link)}
        />
      </div>
    </div>
  );
};
export default Offers;
