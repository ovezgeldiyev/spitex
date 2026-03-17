import React from "react";
import styles from "./blog-post.module.scss";
import image from "@/assets/images/blog/banner.webp";
import { arrowRight } from "@/constants/SVG";
import { newsList } from "@/constants/modul";
import { Link } from "react-router-dom";
import { CustomButton } from "@/components/custom-button/custom-button";

const BlogPost = () => {
  return (
    <section className={styles["blog"]}>
      <div className="auto__container">
        <div className={styles["blog__inner"]}>
          <div className={styles["article"]}>
            <div className={styles["article__title"]}>
              <h6>15. September 2025</h6>
              <h3>Ernährungsrichtlinien für ältere Angehörige</h3>
              <p>
                Entdecken Sie praktische Tipps zur Essensplanung, Snackideen und
                Erinnerungen zur Flüssigkeitszufuhr, um ausgewogene Diäten zu
                gewährleisten, die Gesundheit und Freude im späteren Leben
                unterstützen.
              </p>
              <CustomButton
                aria-label="Link"
                title="Pflegehinweise"
                styleType="solid"
                onClick={() => {}}
              />
            </div>
            <div className={styles["article__banner"]}>
              <img src={image} alt="blog" />
            </div>
            <div className={styles["article__content"]}>
              <h4>Ernährungsrichtlinien für ältere Angehörige</h4>
              <p>
                Wenn unsere Angehörigen älter werden, ändern sich ihre
                Ernährungsbedürfnisse – und eine angemessene Ernährung wird zu
                einem der mächtigsten Werkzeuge, um Gesundheit, Stärke und
                Lebensqualität zu unterstützen. Egal, ob Sie ein Familienpfleger
                oder ein besorgter Enkel sind, diese Richtlinien helfen Ihnen,
                ausgewogene Mahlzeiten zu planen, die den einzigartigen
                Anforderungen älterer Erwachsener gerecht werden.
              </p>
            </div>
            <div className={styles["article__content"]}>
              <h4>Warum Ernährung im späteren Leben wichtig ist</h4>
              <p>
                Das Altern bringt Veränderungen im Stoffwechsel, Appetit und der
                Nährstoffaufnahme mit sich. Wenn die Ernährung unzureichend ist:{" "}
                <br />
                Nehmen Muskelmasse und -kraft ab, was das Sturzrisiko erhöht.{" "}
                <br />
                Die Immunfunktion schwächt sich, wodurch Infektionen
                wahrscheinlicher werden. <br />
                Die Knochendichte kann abnehmen, was das Frakturrisiko erhöht.{" "}
                <br />
                Chronische Erkrankungen wie Diabetes, Bluthochdruck und
                Herzkrankheiten können sich verschlimmern. <br />
                Umgekehrt kann eine ausgewogene Ernährung helfen, Energie zu
                erhalten, die Abwehrkräfte des Körpers zu unterstützen und sogar
                die Stimmung und kognitive Funktionen zu verbessern.
              </p>
            </div>
            <div className={styles["article__content"]}>
              <h4>Wichtige Nährstoffe, die Priorität haben sollten</h4>
              <h6>1. Hochwertiges Protein</h6>
              <ul>
                <li>
                  Warum es wichtig ist: Erhält die Muskulatur und fördert die
                  Wundheilung.
                </li>
                <li>
                  Quellen: Mageres Geflügel, Fisch, Eier, Milchprodukte
                  (Joghurt, Käse), Hülsenfrüchte und Tofu.
                </li>
                <li>
                  Tipp: Streben Sie 1–1,2 g Protein pro kg Körpergewicht täglich
                  an. Teilen Sie es in Portionen von 20–30 g bei jeder Mahlzeit
                  auf.
                </li>
              </ul>
              <h6>2. Hochwertiges Protein</h6>
              <ul>
                <li>
                  Warum es wichtig ist: Erhält die Muskulatur und fördert die
                  Wundheilung.
                </li>
                <li>
                  Quellen: Mageres Geflügel, Fisch, Eier, Milchprodukte
                  (Joghurt, Käse), Hülsenfrüchte und Tofu.
                </li>
                <li>
                  Tipp: Streben Sie 1–1,2 g Protein pro kg Körpergewicht täglich
                  an. Teilen Sie es in Portionen von 20–30 g bei jeder Mahlzeit
                  auf.
                </li>
              </ul>
              <h6>3. Hochwertiges Protein</h6>
              <ul>
                <li>
                  Warum es wichtig ist: Erhält die Muskulatur und fördert die
                  Wundheilung.
                </li>
                <li>
                  Quellen: Mageres Geflügel, Fisch, Eier, Milchprodukte
                  (Joghurt, Käse), Hülsenfrüchte und Tofu.
                </li>
                <li>
                  Tipp: Streben Sie 1–1,2 g Protein pro kg Körpergewicht täglich
                  an. Teilen Sie es in Portionen von 20–30 g bei jeder Mahlzeit
                  auf.
                </li>
              </ul>
            </div>
            <div className={styles["article__content"]}>
              <h4>Fazit</h4>
              <p>
                Ernährung ist nicht nur Treibstoff – sie ist eine Grundlage für
                Vitalität, Unabhängigkeit und Wohlbefinden im späteren Leben.
                Indem Sie sich auf hochwertige Proteine, Ballaststoffe, gesunde
                Fette, wichtige Vitamine und eine angemessene Hydration
                konzentrieren, können Sie Mahlzeiten kreieren, die sowohl Körper
                als auch Geist nähren.
              </p>
            </div>
          </div>
          <div className={styles["blog__inner-title"]}>
            <h3>Verwandte Blogs lesen</h3>
          </div>
          <div className={styles["blog__inner-row"]}>
            {newsList.map((item, index) => (
              <BlogItem itemData={item} key={index} />
            ))}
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

export default BlogPost;
