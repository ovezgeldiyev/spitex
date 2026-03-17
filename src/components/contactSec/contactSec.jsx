import React from "react";
import styles from "./contactSec.module.scss";
import { contactInfoList, topicList } from "@/constants/modul";
import logo1 from "@/assets/images/contact/logo-1.webp";
import logo2 from "@/assets/images/contact/logo-2.webp";
import { CustomButton } from "../custom-button/custom-button";
import { FormField } from "../form-field/form-field";
import { TextField } from "../text-field/text-field";
import CustomSelect from "../custom-select/custom-select";
import classNames from "classnames";

const ContactSec = ({ subtitle, title, formType, styleType }) => {
  return (
    <section
      className={classNames(styles["contact"], {
        [styles.big]: styleType === "big",
        [styles.light]: styleType === "light",
      })}
    >
      <div className="auto__container sm">
        <div className={styles["contact__inner"]}>
          {title && (
            <div className={styles["contact__inner-title"]}>
              {subtitle && <h6 className="sup">{subtitle}</h6>}
              {title && <h2>{title}</h2>}
            </div>
          )}
          <div className={styles["contact__inner-main"]}>
            <div className={styles["info"]}>
              <div className={styles["info__row"]}>
                {contactInfoList.map((item, index) => {
                  return <InfoItem itemData={item} key={index} />;
                })}
              </div>
              <div className={styles["info__logos"]}>
                <div className={styles["infoLogo"]}>
                  <img src={logo1} alt="logo" />
                </div>
                <div className={styles["infoLogo"]}>
                  <img src={logo2} alt="logo" />
                </div>
              </div>
            </div>
            {formType === "normal" && (
              <div className={styles["form"]}>
                <div className={styles["form__title"]}>
                  <h5>Kontaktieren Sie uns</h5>
                </div>
                <div className={styles["form__col"]}>
                  <div className={styles["form__input"]}>
                    <FormField
                      type={"text"}
                      label={"Name"}
                      placeholder={"Bitte Namen eingeben"}
                    />
                  </div>
                  <div className={styles["form__input"]}>
                    <FormField
                      type={"email"}
                      label={"E-Mail"}
                      placeholder={"Bitte E-Mail eingeben"}
                    />
                  </div>
                  <div className={styles["form__input"]}>
                    <FormField
                      type={"text"}
                      label={"Telefonnummer"}
                      placeholder={"Bitte Telefonnummer eingeben"}
                    />
                  </div>
                  <div className={styles["form__input"]}>
                    <TextField
                      row={4}
                      label={"Hinweis"}
                      placeholder={"Bitte Ihren Hinweis hier eingeben"}
                    />
                  </div>
                </div>
                <div className={styles["form__foot"]}>
                  <CustomButton
                    aria-label="Button"
                    title="ABSENDEN"
                    type="submit"
                    styleType="primary"
                    onClick={() => {}}
                  />
                </div>
              </div>
            )}
            {formType === "anonymous" && (
              <div className={styles["form"]}>
                <div className={styles["form__title"]}>
                  <h5>Anonyme Nachricht</h5>
                </div>
                <div className={styles["form__col"]}>
                  <div className={styles["form__input"]}>
                    <CustomSelect
                      label={"Betreff"}
                      list={topicList}
                      selected={topicList[0]}
                    />
                  </div>
                  <div className={styles["form__input"]}>
                    <TextField
                      row={4}
                      label={"Hinweis"}
                      placeholder={"Bitte Ihren Hinweis hier eingeben"}
                    />
                  </div>
                </div>
                <div className={styles["form__foot"]}>
                  <CustomButton
                    aria-label="Button"
                    title="ABSENDEN"
                    type="submit"
                    styleType="primary"
                    onClick={() => {}}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
const InfoItem = ({ itemData }) => {
  return (
    <div className={styles["infoItem"]}>
      <span>{itemData.icon}</span>
      <h5 className="sm">{itemData.title}</h5>
      <p>{itemData.text}</p>
    </div>
  );
};
export default ContactSec;
