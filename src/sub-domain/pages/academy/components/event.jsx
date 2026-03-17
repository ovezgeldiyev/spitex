import React from "react";
import styles from "../academy.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";
import { clockIcon, locationIcon } from "@/constants/SVG";
import { eventList } from "@/constants/modul";

const Event = () => {
  return (
    <section className={styles["event"]}>
      <div className="auto__container">
        <div className={styles["event__inner"]}>
          <div className={styles["event__inner-title"]}>
            <h3>Nehmen Sie an unserer Informationsveranstaltung teil</h3>
            <p>
              Sind Sie neugierig auf unsere Kurse? Nehmen Sie an einer
              kostenlosen, unverbindlichen Informationsveranstaltung teil.
            </p>
          </div>
          <div className={styles["event__inner-col"]}>
            {eventList.map((item, index) => {
              return <EventItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const EventItem = ({ itemData }) => {
  const navigate = useNavigate();

  return (
    <div className={styles["eventItem"]}>
      <div className={styles["eventItem__date"]}>
        <h4>{itemData.day}</h4>
        <div className={styles["eventItem__date-info"]}>
          <p>{itemData.month}</p>
          <p>{itemData.year}</p>
        </div>
      </div>
      <div className={styles["eventItem__content"]}>
        <h5>{itemData.title}</h5>
        <div className={styles["eventItem__content-row"]}>
          <div className={styles["eventItem__info"]}>
            {locationIcon}
            <p>{itemData.location}</p>
          </div>
          <div className={styles["eventItem__info"]}>
            {clockIcon}
            <p>
              {itemData.startTime} – {itemData.endTime}
            </p>
          </div>
        </div>
      </div>
      <div className={styles["eventItem__foot"]}>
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
export default Event;
