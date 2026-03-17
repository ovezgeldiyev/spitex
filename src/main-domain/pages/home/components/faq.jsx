import React, { useState } from "react";
import styles from "../home.module.scss";
import { chevronBottom } from "@/constants/SVG";

export const faqList = [
  {
    id: "1",
    question: "How much does it cost to use Celebrante?",
    answer:
      "It’s completely free for couples and families. Celebrants pay to receive your enquiry.",
  },
  {
    id: "2",
    question: "What’s the difference between browsing and getting matched?",
    answer:
      "Browse Celebrants lets you search and view profiles yourself. Let Us Match You is faster — tell us your details and we’ll share them with multiple celebrants who can reach out to you.",
  },
  {
    id: "3",
    question: "Do you only list wedding celebrants?",
    answer:
      "No, Celebrante includes celebrants for all occasions — weddings, funerals, naming ceremonies, vow renewals, and more.",
  },
  {
    id: "4",
    question: "Are celebrants on Celebrante verified?",
    answer:
      "Yes. We only list registered and professional celebrants who meet Australian standards.",
  },
  {
    id: "5",
    question: "Can I contact multiple celebrants at once?",
    answer:
      "Yes. You can either message them individually through our directory or use the matching form to connect with several celebrants in one step.",
  },
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section className={styles["faq"]}>
      <div className="auto__container">
        <div className={styles["faq__inner"]}>
          <h2>Frequently Asked Questions</h2>
          <div className={styles["faq__inner-col"]}>
            {faqList.map((item, index) => (
              <FaqItem
                key={index}
                itemData={item}
                isActive={activeIndex === index}
                onClick={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FaqItem = ({ itemData, isActive, onClick }) => {
  return (
    <div
      className={styles["faqItem"]}
      onClick={onClick}
    >
      <div className={styles["faqItem__head"]}>
        <h6>{itemData.question}</h6>
        <span className={isActive ? styles["active"] : ""}>{chevronBottom}</span>
      </div>
      <div
        className={styles["faqItem__body"]}
        style={{
          display: isActive ? "block" : "none",
        }}
      >
        <p>{itemData.answer}</p>
      </div>
    </div>
  );
};

export default Faq;
