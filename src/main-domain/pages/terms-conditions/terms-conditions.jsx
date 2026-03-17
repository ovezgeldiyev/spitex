import React from "react";
import styles from "./terms-conditions.module.scss";

const TermsConditions = () => {
  return (
    <section className={styles["terms"]}>
      <div className="auto__container">
        <div className={styles["terms__inner"]}>
          <div className={styles["terms__inner-title"]}>
            <h1 className="ex">Allgemeine Geschäftsbedingungen</h1>
          </div>
          <div className={styles["terms__inner-content"]}>
            <p>
              <b>1. Geltungsbereich</b>
              Die Allgemeinen Geschäftsbedingungen (AGB) regeln das
              Vertragsverhältnis zwischen der Kolibri Care AcademyÓ und den
              Teilnehmenden an Kursen und Weiterbildungsangeboten. Sie gelten
              für alle Anmeldungen, Leistungen und Vertragsabschlüsse, sofern
              keine abweichenden schriftlichen Vereinbarungen getroffen wurden.
              Unsere AGB gelten für jede Kursanmeldung und gelten ab 31.03.25.
            </p>
            <p>
              <b>2. Anmeldung und Vertragsabschluss</b>
              Die Anmeldung zu einem Kurs erfolgt per Anmeldeformular auf der
              Website der Kolibri Care AcademyÓ und ist verbindlich. Der Vertrag
              kommt mit der schriftlichen Anmeldebestätigung durch die Schule
              zustande. Die Zahl der Kursplätze ist beschränkt. Anmeldungen
              werden in der Reihenfolge ihres Eingangs berücksichtigt. Die
              Kolibri Care AcademyÓ behält sich vor, Anmeldungen ohne Angabe von
              Gründen abzulehnen.
            </p>
            <p>
              <b>3. Kursgebühren und Zahlungsbedingungen</b>
              Die Kurskosten sind in den jeweiligen Kursunterlagen oder auf der
              Website ausgewiesen. Die Zahlung erfolgt grundsätzlich vor
              Kursbeginn. Es wird Ihnen ein Einzahlschein zugestellt. Eine
              Ratenzahlung ist nach Vereinbarung möglich. Allfällige
              Förderbeiträge (z. B. durch RAV, Sozialdienste) müssen durch die
              Teilnehmenden selbst beantragt werden. Bei Zahlungsverzug kann die
              Schule den Ausschluss vom Kurs vornehmen.
            </p>
            <p>
              <b>4. Abmeldung, Rücktritt und Kursabbruch</b>
              Eine Abmeldung bis 14 Kalendertage vor Kursbeginn ist mit einer
              Stornierungsgebühr von 20% festgelegt. Eine Abmeldung hat
              schriftlich an die Kolibri Care AcademyÓ zu erfolgen. Bei späterer
              Abmeldung oder Nichterscheinen wird der volle Kursbetrag
              geschuldet. Bei Kursabbruch durch die Teilnehmenden erfolgt keine
              Rückerstattung. In Härtefällen (z. B. Krankheit, Unfall) kann ein
              Antrag auf Rückerstattung oder Verschiebung gestellt werden. Ein
              ärztliches Zeugnis ist erforderlich. Sollte das Aufnahmeverfahren
              negativ verlaufen, wird eine Bearbeitungsgebühr von 10% des
              Kursbeitrags einbehalten.
            </p>
            <p>
              <b>5. Kursorganisation / Änderungen durch die Schule</b>
              Die Schule behält sich vor, Kursdaten, Kursorte, Inhalte oder
              Dozierende bei Bedarf anzupassen. Fällt ein Kurs infolge Krankheit
              der Lehrperson, höherer Gewalt oder zu geringer Teilnehmerzahl
              aus, wird er nach Möglichkeit verschoben oder es erfolgt eine
              Rückerstattung. Ein weitergehender Anspruch (z. B. auf
              Schadenersatz) ist ausgeschlossen.
            </p>
            <p>
              <b>6. Teilnahmepflicht und Kursabschluss</b>
              Die Teilnehmenden verpflichten sich zur regelmässigen und aktiven
              Teilnahme. Die Kolibri Care AcademyÓ behält sich vor, Teilnehmende
              aus einem Kurs auszuschließen, wenn diese sich störend oder
              destruktiv verhalten. Dies gilt ebenfalls, wenn Zweifel daran
              bestehen, dass die eingereichten Unterlagen selbstständig erstellt
              wurden, beispielsweise mit Hilfe von KI oder anderen Personen,
              ohne dies entsprechend zu kennzeichnen oder eigenständig zu
              bearbeiten. Versäumte Kursinhalte müssen eigenständig nachgeholt
              werden. Für den erfolgreichen Abschluss müssen 90% der
              theoretischen und praktischen Inhalte besucht worden sein und die
              Prüfungen positiv abgelegt werden.
            </p>
            <p>
              <b>7. Haftung</b>
              Die Academy haftet nicht für Diebstahl, Verlust oder Beschädigung
              persönlicher Gegenstände. Die Teilnahme erfolgt auf eigene
              Verantwortung. Für Schäden, die durch Teilnehmende verursacht
              werden, haften diese selbst.
            </p>
            <p>
              <b>8. Datenschutz</b>
              Mit der Anmeldung per E-Mail erklären Sie sich mit unserer
              Datenschutz-Erklärung einverstanden. Diese wird Ihnen zur
              Durchsicht mit der Eingangsbestätigung zugesendet.
            </p>
            <p>
              <b>9. Urheberrechte</b>
              Unterrichtsmaterialien (Skripte, Präsentationen, Arbeitsblätter)
              sind urheberrechtlich geschützt und dürfen ohne schriftliche
              Zustimmung der Schule nicht vervielfältigt oder weitergegeben
              werden.
            </p>
            <p>
              <b>10. Gerichtsstand und anwendbares Recht</b>
              Es gilt das Schweizer Recht. Gerichtsstand ist Zürich.
            </p>
            <p>
              <b>11. Schlussbestimmungen</b>
              Mit der Anmeldung akzeptieren die Teilnehmenden diese AGB.
              Änderungen dieser AGB bleiben vorbehalten. Die jeweils gültige
              Version wird auf der Website publiziert oder bei der Anmeldung
              mitgeteilt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsConditions;
