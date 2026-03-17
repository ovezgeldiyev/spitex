import React from "react";
import image1 from "@/assets/images/work/1.webp";
import image2 from "@/assets/images/work/2.webp";
import { useNavigate } from "react-router-dom";
import styles from "../home.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";

export const workList = [
  {
    id: "1",
    image: image1,
    title: "Australia’s largest directory of celebrants",
    text: "Search, filter, and connect directly with celebrants near you.",
    button: "Browse Celebrants",
    link: "#",
  },
  {
    id: "2",
    image: image2,
    title: "Let Us Match You",
    text: "Share your details and get matched with multiple celebrants.",
    button: "Get Matched Now",
    link: "#",
  },
];
const Work = () => {
  return (
    <section className={styles["work"]}>
      <div className="auto__container">
        <div className={styles["work__inner"]}>
          <div className={styles["work__inner-title"]}>
            <h6>
              <span></span>
              How it works
            </h6>
            <h2>Two Easy Ways to Find Your Celebrant</h2>
          </div>
          <div className={styles["work__inner-row"]}>
            {workList.map((item, index) => (
              <WorkItem key={index} itemData={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
const WorkItem = ({ itemData }) => {
  const navigate = useNavigate();

  return (
    <div className={styles["workItem"]}>
      <div className={styles["workItem__bg"]}>
        <img src={itemData.image} alt="image" />
        <div className={styles["workItem__overlay"]}></div>
      </div>
      <div className={styles["workItem__inner"]}>
        <div className={styles["workItem__title"]}>
          <h3>{itemData.title}</h3>
          <p>{itemData.text}</p>
        </div>
        <div className={styles["workItem__foot"]}>
          <CustomButton
            aria-label="Link"
            title={itemData.button}
            styleType="primary"
            onClick={() => {
              navigate(itemData.link);
            }}
          />
        </div>
      </div>
    </div>
  );
};
export default Work;
