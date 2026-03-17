import React from "react";
import styles from "../about.module.scss";
import { insuranceIcon } from "@/constants/SVG";

const Care = () => {
  return (
    <section className={styles["care"]}>
      <div className="auto__container sm">
        <div className={styles["care__inner"]}>
          <div className={styles["care__inner-title"]}>
            <h6 className="sup">Transparente Pflegepreise</h6>
            <h2>Unsere Tarife</h2>
            <p>
              Alle unsere Preise entsprechen den Schweizer Vorschriften für die
              Langzeitpflege (Art. 7a KLV) und dem Pflegegesetz des Kantons
              Zürich.
            </p>
          </div>
          <div className={styles["careTable"]}>
            <div className={styles["careTable__head"]}>
              <div className={styles["th"]}>
                <h6>Dienstleistung</h6>
              </div>
              <div className={styles["th"]}>
                <h6>Tarif (Stand 1. Januar 2023)</h6>
              </div>
            </div>
            <div className={styles["careTable__body"]}>
              <div className={styles["careTable__row"]}>
                <div className={styles["td"]}>
                  <p>Bewertung & Beratung</p>
                </div>
                <div className={styles["td"]}>
                  <p>CHF 76.90 / Stunde</p>
                </div>
              </div>
              <div className={styles["careTable__row"]}>
                <div className={styles["td"]}>
                  <p>Grundpflege</p>
                </div>
                <div className={styles["td"]}>
                  <p>CHF 52.60 / Stunde</p>
                </div>
              </div>
              <div className={styles["careTable__row"]}>
                <div className={styles["td"]}>
                  <p>Behandlungspflege</p>
                </div>
                <div className={styles["td"]}>
                  <p>CHF 63.00 / Stunde</p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles["care__inner-row"]}>
            <div className={styles["careItem"]}>
              <p className="sm">
                Der 5-Minuten-Abrechnungsintervall (mindestens 10 Minuten pro
                Besuch) und die tiers payant (Abrechnung von
                KLV-Dienstleistungen an Krankenversicherer) gelten.
              </p>
            </div>
            <div className={styles["careItem"]}>
              <p className="sm">
                Laut dem Pflegegesetz des Kantons Zürich müssen die Patienten
                einen Selbstbehalt von CHF 7.65 pro Tag leisten.
              </p>
            </div>
          </div>
          <div className={styles["careInfo"]}>
            <div className={styles["careInfo__title"]}>
              {insuranceIcon}
              <h6> KRANKENVERSICHERUNGEN</h6>
            </div>
            <p className="sm">
              Spitex Cura Mobile wird von allen Krankenversicherungen anerkannt.
              Wir sind berechtigt, die Grundpflege, Behandlungen, Bewertungen
              und Beratungen gemäß Artikel 7 der Verordnung über die Leistungen
              der Krankenversicherung (KLV) über die obligatorische
              Grundversicherung der Krankenversicherungen abzurechnen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Care;
