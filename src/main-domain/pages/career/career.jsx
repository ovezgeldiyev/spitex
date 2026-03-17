import React from "react";
import styles from "./career.module.scss";
import { useNavigate } from "react-router-dom";
import { CustomButton } from "@/components/custom-button/custom-button";
import {
  careerIcon1,
  careerIcon2,
  careerIcon3,
  careerIcon4,
  careerIcon5,
} from "@/constants/SVG";

const Career = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["career"]}>
      <div className={styles["careerTop"]}>
        <div className="auto__container">
          <div className={styles["careerTop__inner"]}>
            <h1 className="sm">Karriere</h1>
          </div>
        </div>
      </div>
      <div className="auto__container">
        <div className={styles["career__inner"]}>
          <div className={styles["careerContent"]}>
            <h3>Pflegen Sie ein Familienmitglied zu Hause?</h3>
            <div className={styles["careerContent__text"]}>
              <p>
                Die Spitex Cura Mobile schätzt Ihr Engagement und bietet Ihnen
                einen offiziellen Arbeitsvertrag an. Eine fachlich qualifizierte
                Pflegeperson schätzt mit Ihnen gemeinsam den Pflegebedarf ein
                und unterstützt sie bei Unklarheiten. Sie beurteilt den Zustand
                Ihres Familienmitglieds regelmässig neu.
              </p>
            </div>
            <div className={styles["careerContent__text"]}>
              <h5>Ihre Vorteile</h5>
              <p>
                Transparente und faire Bezahlung Ihrer Pflegeleistungen <br />
                Begleitung und Unterstützung durch qualifiziertes Pflegepersonal{" "}
                <br />
                Entlastung in Notfallsituationen oder während Ihrer Ferien
              </p>
            </div>
            <div className={styles["careerContent__foot"]}>
              <CustomButton
                aria-label="Link"
                title="unverbindliche Beratung"
                styleType="primary"
                onClick={() => {}}
              />
              <CustomButton
                aria-label="Link"
                title="Kontaktformular"
                styleType="solid"
                onClick={() => navigate("/contact/")}
              />
            </div>
          </div>
          <div className={styles["careerContent"]}>
            <h3>Sei die Veränderung, die du in der Welt sehen möchtest.</h3>
            <div className={styles["careerContent__text"]}>
              <p>
                Pflege ist mehr als ein Beruf – sie ist eine Haltung. Eine
                Entscheidung, mit Herz, Verstand und Mitgefühl für andere da zu
                sein. Wenn du jeden Tag etwas bewirken möchtest, bist du bei uns
                genau richtig!
              </p>
              <h5 className="sm">Wir glauben: Gute Pflege verändert Leben.</h5>
              <p>
                Und die Menschen, die sie leisten, verdienen Respekt,
                Unterstützung und echte Perspektiven.
              </p>
              <h5 className="sm">Gemeinsam gestalten wir die Pflege neu</h5>
              <p>
                Wir suchen Menschen, die Verantwortung übernehmen wollen. Die
                nicht einfach nur mitlaufen, sondern mitgestalten möchten.
                Menschen wie dich.
              </p>
            </div>
            <div className={styles["careerContent__text"]}>
              <h6>Was du bei uns findest:</h6>
              <ul>
                <li>
                  <p>
                    {careerIcon1}
                    <b>Wertschätzung,</b> die nicht nur gesagt, sondern gelebt
                    wird
                  </p>
                </li>
                <li>
                  <p>
                    {careerIcon2}
                    <b>Arbeitszeiten,</b> die zum Leben passen
                  </p>
                </li>
                <li>
                  <p>
                    {careerIcon3}
                    <b>Weiterbildungen,</b> die dich wachsen lassen
                  </p>
                </li>
                <li>
                  <p>
                    {careerIcon4}
                    <b>Teamgeist,</b> der trägt – auch an stressigen Tagen
                  </p>
                </li>
                <li>
                  <p>
                    {careerIcon5}
                    <b>Raum für Ideen,</b> um Pflege besser zu machen
                  </p>
                </li>
              </ul>
            </div>
            <div className={styles["careerContent__foot"]}>
              <CustomButton
                aria-label="Link"
                title="Registrieren"
                styleType="primary"
                onClick={() => navigate("/contact/")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;
