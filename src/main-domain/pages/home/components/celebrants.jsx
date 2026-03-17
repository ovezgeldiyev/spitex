import React from "react";
import image1 from "@/assets/images/celebrants/1.webp";
import image2 from "@/assets/images/celebrants/2.webp";
import image3 from "@/assets/images/celebrants/3.webp";
import image4 from "@/assets/images/celebrants/4.webp";

import styles from "../home.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { starIcon } from "@/constants/SVG";

export const celebrantsList = [
  {
    id: "1",
    image: image1,
    name: "Bronwyn Saleh",
    rate: "5.0",
    reviews: "1000+",
    text: "Bronwyn crafts warm, story-filled ceremonies across Brisbane & beyond.",
    link: "#",
    tags: [
      {
        id: "1",
        text: "Wedding",
      },
      {
        id: "2",
        text: "Commitment",
      },
      {
        id: "3",
        text: "Naming",
      },
      {
        id: "4",
        text: "Renewal of Vows",
      },
      {
        id: "5",
        text: "Funeral",
      },
    ],
  },
  {
    id: "2",
    image: image2,
    name: "David Campbell",
    rate: "5.0",
    reviews: "829",
    text: "Your ceremony, your way — personalised by David with heart and experience.",
    link: "#",
    tags: [
      {
        id: "1",
        text: "Wedding",
      },
      {
        id: "2",
        text: "Commitment",
      },
      {
        id: "3",
        text: "Naming",
      },
      {
        id: "4",
        text: "Renewal of Vows",
      },
      {
        id: "5",
        text: "Funeral",
      },
    ],
  },
  {
    id: "3",
    image: image3,
    name: "Name Surname",
    rate: "5.0",
    reviews: "710",
    text: "Your ceremony, your way — personalised by David with heart and experience.",
    link: "#",
    tags: [
      {
        id: "1",
        text: "Wedding",
      },
      {
        id: "2",
        text: "Commitment",
      },
      {
        id: "3",
        text: "Naming",
      },
      {
        id: "4",
        text: "Renewal of Vows",
      },
      {
        id: "5",
        text: "Funeral",
      },
    ],
  },
  {
    id: "4",
    image: image4,
    name: "Name Surname",
    rate: "5.0",
    reviews: "510",
    text: "Your ceremony, your way — personalised by David with heart and experience.",
    link: "#",
    tags: [
      {
        id: "1",
        text: "Wedding",
      },
      {
        id: "2",
        text: "Commitment",
      },
      {
        id: "3",
        text: "Naming",
      },
      {
        id: "4",
        text: "Renewal of Vows",
      },
      {
        id: "5",
        text: "Funeral",
      },
    ],
  },
];
const Celebrants = () => {
  return (
    <section className={styles["celebrants"]}>
      <div className="auto__container">
        <div className={styles["celebrants__inner"]}>
          <div className={styles["celebrants__inner-title"]}>
            <h6>
              <span></span>
              Handpicked & Trusted
            </h6>
            <h2>Meet Some of Our Celebrants</h2>
            <p>
              Here’s a glimpse of the celebrants available to help you celebrate
              life’s important moments.
            </p>
          </div>
          <div className={styles["celebrants__inner-slider"]}>
            {celebrantsList.map((item, index) => (
              <CelebrantsItem key={index} itemData={item} />
            ))}
          </div>
          <div className={styles["celebrants__inner-foot"]}>
            <CustomButton
              aria-label="Link"
              title="Browse All Celebrants"
              styleType="primary"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
const CelebrantsItem = ({ itemData }) => {
  return (
    <div className={styles["celebrantsItem"]}>
      <div className={styles["celebrantsItem__image"]}>
        <img src={itemData.image} alt="image" />
      </div>
      <div className={styles["celebrantsItem__content"]}>
        <div className={styles["celebrantsItem__title"]}>
          <h6>{itemData.name}</h6>
          <div className={styles["celebrantsItem__rate"]}>
            <span>{starIcon}</span>
            <p>
              {itemData.rate} ({itemData.reviews} reviews)
            </p>
          </div>
          <p>{itemData.text}</p>
        </div>

        <div className={styles["celebrantsItem__foot"]}>
          <div className={styles["celebrantsItem__tags"]}>
            {itemData.tags.map((item, index) => (
              <a href={item.url || "#"} key={index}>
                {item.text}
              </a>
            ))}
          </div>
          <a href={itemData.link} className={styles["celebrantsItem__link"]}>
            Request Quote
          </a>
        </div>
      </div>
    </div>
  );
};
export default Celebrants;
