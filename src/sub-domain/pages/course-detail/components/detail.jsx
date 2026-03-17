import React from "react";
import styles from "../course-detail.module.scss";
import { applyIcon3, globeIcon, linkedin, twitter } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { teamList } from "@/constants/modul";
import { useNavigate } from "react-router-dom";

const Detail = () => {
  const navigate = useNavigate();
  return (
    <section className={styles["detail"]}>
      <div className="auto__container sm">
        <div className={styles["detail__inner"]}>
          <div className={styles["detail__inner-content"]}>
            <h2>Zielsetzung</h2>
            <p>
              Die Weiterbildung „Palliative Care“ verfolgt das Ziel,
              Pflegekräfte in die Lage zu versetzen, Menschen mit unheilbaren,
              lebensbedrohlichen oder chronisch fortschreitenden Erkrankungen
              ganzheitlich, empathisch und professionell zu begleiten. Die
              Teilnehmenden sollen lernen, die körperlichen, psychosozialen,
              spirituellen und kulturellen Bedürfnisse von Patient:innen und
              deren Angehörigen wahrzunehmen, zu verstehen und im
              interprofessionellen Team angemessen darauf zu reagieren. Darüber
              hinaus fördert die Weiterbildung die Reflexionsfähigkeit, die
              Kommunikationskompetenz sowie das ethische
              Verantwortungsbewusstsein der Pflegekräfte im Umgang mit Sterben,
              Tod und Trauer. Ziel ist es, die eigene pflegerische Haltung zu
              stärken und eine Lebensqualität bis zuletzt zu ermöglichen.
            </p>
          </div>
          <div className={styles["detailInfo"]}>
            <h5>Für wen ist dieser Kurs?</h5>
            <div className={styles["detailInfo__tag"]}>
              {applyIcon3}
              <p>Familie & Freunde</p>
            </div>
          </div>
          <div className={styles["detail__inner-content"]}>
            <h2>Voraussetzungen für die Teilnahme</h2>
            <ul>
              <li>Mindestalter: 18 Jahre</li>
              <li>
                Sprachkompetenz Deutsch: mindestens Niveau B1 bis B2, Nachweis
                erforderlich
              </li>
              <li>
                Mindestens abgeschlossene Pflegehilfeausbildung, Nachweis
                erforderlich
              </li>
              <li>Körperliche, geistige und seelische Gesundheit</li>
              <li>
                Interesse an der Begleitung von hilfs- und pflegebedürftigen
                Menschen
              </li>
              <li>Interesse am Thema Sterben, Tod und Trauer</li>
            </ul>
          </div>
          <div className={styles["detail__inner-content"]}>
            <h2>Lerninhalte</h2>
            <ul>
              <li>Sterbeprozess</li>
              <li>Wünsche und Bedürfnisse Sterbender</li>
              <li>Belastende Symptome erkennen und behandeln</li>
              <li>Kommunikation mit Sterbenden und Angehörigen</li>
            </ul>
          </div>
          <div className={styles["detail__inner-content"]}>
            <h2>Dauer</h2>
            <ul>
              <li>2 Tage zu 8 Unterrichtseinheiten</li>
            </ul>
          </div>
          <div className={styles["detail__inner-content"]}>
            <h2>Anerkennnung</h2>
            <p>
              Sie erhalten im Anschluss ein Zertifikat für die Weiterbildung
              Palliative Care. Der Kurs wird Ihnen vollumfänglich an Ihre
              bestehenden Ausbildungen angerechnet.
            </p>
          </div>
          <div className={styles["detail__inner-content"]}>
            <h2>Vorgehen</h2>
            <ul>
              <li>
                <b>Schritt 1: Kurs aussuchen</b>
                Wählen Sie unter www.campus-betreuung.ch den Kurs aus bezahlen
                direkt via Kreditkarte, Twint oder Rechnung.
              </li>
              <li>
                <b>Schritt 2: Kurs absolvieren</b>
                Sie erhalten von uns alle entsprechenden Informationen, Zugänge
                und Unterlagen.
              </li>
              <li>
                <b>Schritt 3: Abschluss Kurs</b>
                Nachdem Sie die Weiterbildung besucht haben, stellen wir Ihnen
                ein Zertifikat aus und versenden es per Post.
              </li>
            </ul>
          </div>
          <div className={styles["detail__inner-content"]}>
            <h2>Anfragen</h2>
            <p>
              Für Fragen stehen wir Ihnen gerne zur Verfügung. Kolibri Care
              Academy Heerenwiesen 1 8051 Zürich
            </p>
            <CustomButton
              aria-label="Link"
              title="Kontaktieren Sie uns"
              styleType="solid"
              onClick={() => navigate("/sub/event-form")}
            />
          </div>
          <div className={styles["team"]}>
            <h2>Lernen Sie Ihre Dozenten kennen</h2>
            <div className={styles["team__row"]}>
              {teamList.map((item, index) => {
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
export default Detail;
