import { calendarIcon, clockIcon2, locationIcon } from "@/constants/SVG";
import React from "react";
import styles from "../event-form.module.scss";
import { useNavigate } from "react-router-dom";
import { CustomButton } from "@/components/custom-button/custom-button";
import CustomSelect from "@/components/custom-select/custom-select";
import { FormField } from "@/components/form-field/form-field";
import { TextField } from "@/components/text-field/text-field";
import { sourceList } from "@/constants/modul";

const Form = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["form"]}>
      <div className="auto__container">
        <form className={styles["form__inner"]}>
          <div className={styles["form__inner-top"]}>
            <div className={styles["formInfo"]}>
              <h5 className="sm">
                Spitex Cura Akademie Informationsveranstaltung
              </h5>
              <ul>
                <li>
                  {locationIcon}
                  <p>
                    Spitex Cura Mobiles Ausbildungszentrum. Musterstrasse 10,
                    8050 Zürich
                  </p>
                </li>
                <li>
                  {clockIcon2}
                  <p>18:00 – 19:30</p>
                </li>
                <li>
                  {calendarIcon}
                  <p>18 September, 2025</p>
                </li>
              </ul>
            </div>
            <p>
              Entdecken Sie unsere kombinierten und Online-Betreuungsprogramme,
              stellen Sie live Fragen und werfen Sie einen ersten Blick auf
              unsere Schulungseinrichtungen. Es werden leichte Erfrischungen
              serviert.
            </p>
          </div>
          <div className={styles["form__inner-col"]}>
            <div className={styles["form__input"]}>
              <FormField type={"text"} label={"Vollständiger Name"} />
            </div>
            <div className={styles["form__input"]}>
              <FormField type={"email"} label={"E-Mail-Adresse"} />
            </div>
            <div className={styles["form__input"]}>
              <CustomSelect
                label={"Wie haben Sie von uns erfahren?"}
                list={sourceList}
                selected={sourceList[0]}
              />
            </div>
            <div className={styles["form__input"]}>
              <TextField row={5} label={"Kommentar (Optional)"} />
            </div>
          </div>
          <div className={styles["form__inner-foot"]}>
            <CustomButton
              aria-label="Button"
              title="Bewerbung abschicken"
              type="submit"
              styleType="uniq"
              onClick={() => navigate("/sub/success")}
            />
          </div>
        </form>
      </div>
    </section>
  );
};

export default Form;
