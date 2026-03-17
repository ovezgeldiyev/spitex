import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./custom-select.module.scss";
import classNames from "classnames";
import { chevronBottom } from "@/constants/SVG";

const CustomSelect = ({
  selected = null,
  list,
  compareKey = "value",
  styleType,
  onChange,
  label,
}) => {
  const wrapper = useRef(null);
  const [active, setActive] = useState(false);
  const [currentList, setCurrentList] = useState(list);
  const [currentSelected, setCurrentSelected] = useState(selected);

  const onClick = (item) => {
    setCurrentSelected(item);
    if (onChange) onChange(item);
    setActive(false);
  };

  const toggleActive = () => {
    setActive(!active);
  };

  useEffect(() => {
    setCurrentList(
      !currentSelected
        ? list
        : list.filter((item) => {
            return item[compareKey] !== currentSelected[compareKey];
          })
    );
  }, [list, currentSelected, compareKey]);

  useEffect(() => {
    setCurrentSelected(selected);
  }, [selected]);

  useEffect(() => {
    const windowClick = ({ target }) => {
      if (wrapper.current && !wrapper.current.contains(target))
        setActive(false);
    };

    if (active) window.addEventListener("click", windowClick);
    else window.removeEventListener("click", windowClick);

    return () => window.removeEventListener("click", windowClick);
  }, [active]);

  return (
    <div className={styles["select__outer"]}>
      <p>
        {label}
      </p>
      <div
        className={classNames(styles["select"], {
          [styles.active]: active,
          [styles.rounded]: styleType === "rounded",
        })}
        ref={wrapper}
      >
        <div className={styles["select__selected"]} onClick={toggleActive}>
          <span>{currentSelected ? currentSelected.value : "---"}</span>
          {chevronBottom}
        </div>
        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              exit={{ opacity: 0, y: 10 }}
              className={styles["select__options"]}
            >
              {currentList.map((item, index) => (
                <div
                  className={styles["select__option"]}
                  key={index}
                  onClick={() => onClick(item)}
                >
                  {item.value}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CustomSelect;
