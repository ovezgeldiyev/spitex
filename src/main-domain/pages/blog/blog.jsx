import React, { useState, useEffect } from "react";
import styles from "./blog.module.scss";
import image from "@/assets/images/blog/banner.webp";
import { arrowRight } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { blogList } from "@/constants/modul";
import { Link } from "react-router-dom";

const Blog = () => {
  const [visibleCount, setVisibleCount] = useState(20);
  const [isMobile, setIsMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      setVisibleCount(mobile ? 4 : 20);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleShowMore = () => {
    if (expanded) {
      setVisibleCount(isMobile ? 4 : 20);
    } else {
      setVisibleCount(blogList.length);
    }
    setExpanded(!expanded);
  };

  return (
    <section className={styles["blog"]}>
      <div className="auto__container">
        <div className={styles["blog__inner"]}>
          <div className={styles["blogMain"]}>
            <div className={styles["blogMain__image"]}>
              <div className={styles["blogMain__image-inner"]}>
                <img src={image} alt="image" />
              </div>
            </div>
            <div className={styles["blogMain__content"]}>
              <h3>Ernährungsrichtlinien für ältere Angehörige</h3>
              <p>
                Entdecken Sie praktische Tipps zur Essensplanung, Snackideen und
                Erinnerungen zur Flüssigkeitszufuhr, um ausgewogene Diäten zu
                gewährleisten, die Gesundheit und Freude im späteren Leben
                unterstützen.
              </p>
              <Link to="/blog-post">Blog lesen {arrowRight}</Link>
            </div>
          </div>

          <div className={styles["blogCategory"]}>
            <div className={styles["blogCategory__title"]}>
              <p>Nach Kategorien suchen</p>
            </div>
            <div className={styles["blogCategory__row"]}>
              <button type="button">Pflege-Tipps</button>
              <button type="button">Ausbildung & Weiterbildung</button>
              <button type="button">Gemeinschaftsgeschichten</button>
              <button type="button">Unternehmensnachrichten</button>
              <button type="button">Ressourcen für Familienpfleger</button>
              <button type="button">Wohlbefinden & Ernährung</button>
              <button type="button">Häufig gestellte Fragen</button>
              <button type="button">Veranstaltungen & Workshops</button>
              <button type="button">Richtlinien & Akkreditierung</button>
              <button type="button">Anleitungen</button>
            </div>
          </div>

          <div className={styles["blog__inner-row"]}>
            {blogList.slice(0, visibleCount).map((item, index) => (
              <BlogItem itemData={item} key={index} />
            ))}
          </div>

          <div className={styles["blog__inner-foot"]}>
            {blogList.length > (isMobile ? 4 : 20) && (
              <CustomButton
                aria-label="Button"
                title={expanded ? "Show Less" : "Show More"}
                styleType="solid"
                onClick={toggleShowMore}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const BlogItem = ({ itemData }) => {
  return (
    <Link to={itemData.link || "#"} className={styles["blogItem"]}>
      <div className={styles["blogItem__image"]}>
        <img src={itemData.image} alt="blog" />
      </div>
      <div className={styles["blogItem__content"]}>
        <h5 className="sm">{itemData.title}</h5>
        <div className={styles["blogItem__link"]}>Blog lesen {arrowRight}</div>
      </div>
    </Link>
  );
};

export default Blog;
