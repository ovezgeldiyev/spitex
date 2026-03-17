import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import classNames from "classnames";
import logo from "@/assets/images/logo.webp";
import logo2 from "@/assets/images/logo-2.webp";
import styles from "./header.module.scss";
import { heartIcon, homeIcon } from "@/constants/SVG";

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation();

  const isSubPage = location.pathname.startsWith("/sub");

  useEffect(() => {
    if (menu) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [menu]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.body.classList.remove("active");
  }, [location]);

  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };

  useEffect(() => {
    const scrollFunc = () => {
      setIsSticky(window.scrollY >= 60);
    };
    window.addEventListener("scroll", scrollFunc);
    return () => {
      window.removeEventListener("scroll", scrollFunc);
    };
  }, []);

  return (
    <header
      className={classNames(
        styles["header"],
        isSticky && styles["sticky"],
        isSubPage && styles["light"]
      )}
    >
      <div className="auto__container">
        <div className={styles["header__inner"]}>
          <Link
            to={isSubPage ? "/sub/" : "/"}
            className={styles["header__inner-logo"]}
          >
            {!isSubPage ? (
              <img src={logo} alt="logo" />
            ) : (
              <img src={logo2} alt="logo" />
            )}
          </Link>

          <nav
            className={classNames(styles["nav"], menu && styles["active"])}
            onClick={close}
          >
            {!isSubPage ? (
              <ul className={styles["nav__inner"]}>
                <li>
                  <NavLink to="/" aria-label="Home" className={styles["sm"]}>
                    {homeIcon}
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" aria-label="Über uns">
                    Über uns
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/team" aria-label="Team">
                    Team
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/sub" aria-label="Ausbildung">
                    Ausbildung
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/blog" aria-label="Blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/contact" aria-label="Kontakt">
                    Kontakt
                  </NavLink>
                </li>
                <li>
                  <a href="#" aria-label="Spenden">
                    <span>{heartIcon}</span>
                    Spenden
                  </a>
                </li>
              </ul>
            ) : (
              <ul className={styles["nav__inner"]}>
                <li>
                  <NavLink to="/" aria-label="Home" className={styles["sm"]}>
                    {homeIcon}
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/sub/" end  aria-label="Ausbildung">
                    Ausbildung
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/sub/team" aria-label="Team">
                    Team
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/blog" aria-label="Blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/sub/contact" aria-label="Kontakt">
                    Kontakt
                  </NavLink>
                </li>
                <li>
                  <a href="#" aria-label="Olat">
                    Olat
                  </a>
                </li>
              </ul>
            )}
          </nav>
          <div
            className={classNames(styles["burger"], menu && styles["active"])}
            id="menuBtn"
            onClick={() => setMenu(!menu)}
          >
            <span></span>
          </div>
        </div>
      </div>
    </header>
  );
}
