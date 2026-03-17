import React from "react";
import styles from "./footer.module.scss";
import { facebook, instagram, tiktokIcon } from "@/constants/SVG";

export default function Footer() {
  return (
    <footer className={styles["footer"]}>
      <div className="auto__container">
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-row"]}>
            <div className={styles["footer__inner-main"]}>
              <div className={styles["footer__inner-logo"]}>
              </div>
              <p>
                Celebrante supports couples and families across Australia with
                trusted celebrants.
              </p>
            </div>
            <div className={styles["footer__inner-links"]}>
              <div className={styles["footer__inner-col"]}>
                <h6>Main Links</h6>
                <a href="#">Home</a>
                <a href="#">Browse Celebrants</a>
                <a href="#">Get Matched Now</a>
                <a href="#">About Us</a>
                <a href="#">How it works</a>
                <a href="#">Blogs</a>
                <a href="#">Contact</a>
              </div>
              <div className={styles["footer__inner-col"]}>
                <h6>Helpful Links</h6>
                <a href="#">Login / Sign Up</a>
                <a href="#">Favourites</a>
                <a href="#">FAQ</a>
              </div>
              <div className={styles["footer__inner-col"]}>
                <h6>Legal & Trust</h6>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms & Conditions</a>
                <a href="#">FAQs</a>
                <a href="#">How It Works</a>
                <a href="#">Vow Renewals</a>
              </div>
            </div>
          </div>
          <div className={styles["footer__inner-copy"]}>
            <p>© 2025 Celebrante – All Rights Reserved</p>
            <div className={styles["social"]}>
              <a href="#">{facebook}</a>
              <a href="#">{instagram}</a>
              <a href="#">{tiktokIcon}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
