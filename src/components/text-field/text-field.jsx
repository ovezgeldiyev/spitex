import { useState } from "react";
import styles from "./text-field.module.scss";
import classNames from "classnames";

const TextField = ({
  value,
  row,
  placeholder,
  onChange,
  disabled,
  label,
  error,
  errorText,
  icon,
}) => {
  const [more, setMore] = useState(false);

  return (
    <div className={styles["input__outer"]}>
      {label && <p>{label}</p>}
      <div
        className={classNames(styles["input"], {
          [styles.error]: error,
          [styles.uniq]: icon,
        })}
      >
        <textarea
          rows={row ? row : more ? 10 : 5}
          placeholder={placeholder ? placeholder : ""}
          value={value}
          onChange={onChange}
          disabled={disabled}
        ></textarea>

        {error && <p className={styles["error"]}>{errorText}</p>}
      </div>
    </div>
  );
};

export { TextField };
