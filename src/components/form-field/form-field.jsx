import styles from "./form-field.module.scss";
import classNames from "classnames";

const FormField = ({
  error,
  errorText,
  defaultValue,
  type,
  placeholder,
  onChange,
  disabled,
  icon,
  label,
}) => {
  return (
    <div className={styles["input__outer"]}>
      {label && <p>{label}</p>}
      <div
        className={classNames(styles["input"], {
          [styles.error]: error,
          [styles.uniq]: icon,
        })}
      >
        {icon && <span className={styles["input__icon"]}>{icon}</span>}
        <input
          disabled={disabled}
          type={type ? type : "text"}
          placeholder={placeholder ? placeholder : ""}
          defaultValue={defaultValue}
          onChange={onChange}
        />
        {error && <p className={styles["error"]}>{errorText}</p>}
      </div>
    </div>
  );
};

export { FormField };
