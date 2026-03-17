import React from "react";
import styles from "../home.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { Link, useNavigate } from "react-router-dom";
import { arrowRight } from "@/constants/SVG";
import { newsList } from "@/constants/modul";

const News = () => {
  const navigate = useNavigate();
  return (
    <section className={styles["news"]}>
      <div className="auto__container">
        <div className={styles["news__inner"]}>
          <div className={styles["news__inner-title"]}>
            <h6 className="sup">Einblicke & Nachrichten</h6>
            <h2>Pflege- & Einblicke-Blog</h2>
          </div>
          <div className={styles["news__inner-row"]}>
            {newsList.map((item, index) => {
              return <NewsItem itemData={item} key={index} />;
            })}
          </div>
          <div  className={styles["news__inner-foot"]}>
            <CustomButton
              aria-label="Link"
              title="Alle Artikel anzeigen"
              styleType="solid"
              onClick={() => navigate("/blog/")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
const NewsItem = ({ itemData }) => {
  return (
    <Link aria-label="Link" to={itemData.link} className={styles["newsItem"]}>
      <div className={styles["newsItem__image"]}>
        <img src={itemData.image} alt="news" />
      </div>
      <div className={styles["newsItem__content"]}>
        <h5 className="sm">{itemData.title}</h5>
        <div className={styles["newsItem__link"]}>Blog lesen {arrowRight}</div>
      </div>
    </Link>
  );
};
export default News;
