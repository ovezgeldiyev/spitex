import { imageIcon } from "@/constants/SVG";
import React from "react";
import styles from "../course-form.module.scss";
import { useNavigate } from "react-router-dom";
import { CustomButton } from "@/components/custom-button/custom-button";
import CustomSelect from "@/components/custom-select/custom-select";
import { FormField } from "@/components/form-field/form-field";
import { TextField } from "@/components/text-field/text-field";
import { cityList, countryList, postCodeList } from "@/constants/modul";
import classNames from "classnames";
import { dayList, monthList, yearList } from "@/constants/dateLists";

const Form = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["form"]}>
      <div className="auto__container">
        <form className={styles["form__inner"]}>
          <div className={styles["formItem"]}>
            <p>Vollständiger Name</p>
            <div className={styles["formItem__row"]}>
              <div className={styles["form__input"]}>
                <FormField type={"text"} />
                <p>Vorname</p>
              </div>
              <div className={styles["form__input"]}>
                <FormField type={"text"} />
                <p>Nachname</p>
              </div>
            </div>
          </div>
          <div className={styles["formItem"]}>
            <p>Passwort</p>
            <div className={styles["formItem__row"]}>
              <div className={styles["form__input"]}>
                <FormField type={"password"} />
                <p>Passwort</p>
              </div>
              <div className={styles["form__input"]}>
                <FormField type={"password"} />
                <p>Passwort bestätigen</p>
              </div>
            </div>
          </div>
          <div className={styles["formItem"]}>
            <p>Adresse</p>
            <div className={styles["formItem__row"]}>
              <div className={classNames(styles["form__input"], styles["big"])}>
                <FormField type={"text"} />
              </div>
              <div className={classNames(styles["form__input"], styles["sm"])}>
                <CustomSelect list={countryList} selected={countryList[0]} />
                <p>Land</p>
              </div>
              <div className={classNames(styles["form__input"], styles["sm"])}>
                <CustomSelect list={cityList} selected={cityList[0]} />
                <p>Stadt</p>
              </div>
              <div className={classNames(styles["form__input"], styles["sm"])}>
                <CustomSelect list={postCodeList} selected={postCodeList[0]} />
                <p>Postleitzahl</p>
              </div>
            </div>
          </div>
          <div className={classNames(styles["formItem"], styles["center"])}>
            <p>Telefon</p>
            <div className={styles["formItem__row"]}>
              <div className={classNames(styles["form__input"], styles["big"])}>
                <FormField type={"tel"} />
              </div>
            </div>
          </div>
          <div className={classNames(styles["formItem"], styles["center"])}>
            <p>Geschlecht</p>
            <div className={styles["formItem__radios"]}>
              <label className={styles["radio"]}>
                <div className={styles["radio__box"]}>
                  <input type="radio" name="gender" defaultChecked />
                  <span></span>
                </div>
                <p>Männlich</p>
              </label>
              <label className={styles["radio"]}>
                <div className={styles["radio__box"]}>
                  <input type="radio" name="gender" />
                  <span></span>
                </div>
                <p>Weiblich</p>
              </label>
            </div>
          </div>
          <div className={styles["formItem"]}>
            <p>Geburtsdatum</p>
            <div className={styles["formItem__row"]}>
              <div className={classNames(styles["form__input"], styles["ex"])}>
                <CustomSelect list={dayList} selected={dayList[0]} />
                <p>Tag</p>
              </div>
              <div className={classNames(styles["form__input"], styles["mid"])}>
                <CustomSelect list={monthList} selected={monthList[0]} />
                <p>Monat</p>
              </div>
              <div className={classNames(styles["form__input"], styles["ex"])}>
                <CustomSelect
                  list={yearList}
                  selected={yearList[yearList.length - 1]}
                />
                <p>Jahr</p>
              </div>
            </div>
          </div>
          <div className={classNames(styles["formItem"], styles["center"])}>
            <p>Rechnungsadresse</p>
            <div className={styles["formItem__row"]}>
              <div className={classNames(styles["form__input"], styles["big"])}>
                <FormField type={"text"} />
              </div>
            </div>
          </div>
          <div className={styles["formItem"]}>
            <p>Dokumentation</p>
            <div className={styles["formItem__row"]}>
              <div className={styles["form__input"]}>
                <div className={styles["formUpload"]}>
                  <p>Bild hochladen</p>
                  {imageIcon}
                  <input type="file" />
                </div>
                <p>Vorderseite des Ausweises</p>
              </div>
              <div className={styles["form__input"]}>
                <div className={styles["formUpload"]}>
                  <p>Bild hochladen</p>
                  {imageIcon}
                  <input type="file" />
                </div>
                <p>Rückseite des Ausweises</p>
              </div>
            </div>
          </div>
          <div className={styles["formItem"]}>
            <p>
              Letztes <br />
              Schulzeugnis
            </p>
            <div className={styles["formItem__row"]}>
              <div className={classNames(styles["form__input"], styles["big"])}>
                <div className={styles["formUpload"]}>
                  <p>
                    Schulabschlusszeugnis hochladen <span>PDF, JPG, DOC</span>
                  </p>
                  {imageIcon}
                  <input type="file" />
                </div>
              </div>
            </div>
          </div>
          <div className={styles["formItem"]}>
            <p>Zusätzliche Anmerkungen</p>
            <div className={styles["formItem__row"]}>
              <div className={classNames(styles["form__input"], styles["big"])}>
                <TextField row={5} />
              </div>
            </div>
          </div>
          <label className={styles["check"]}>
            <div className={styles["check__box"]}>
              <input type="checkbox" />
              <span></span>
            </div>
            <p>
              Ich habe die allgemeinen Geschäftsbedingungen zur Kenntnis
              genommen.
            </p>
          </label>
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
