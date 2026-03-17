import FootTop from "@/components/foot-top/foot-top";
import Intro from "@/components/intro/intro";
import React from "react";
import Form from "./components/form";

const CourseForm = () => {
  return (
    <>
      <Intro
        subtitle="JETZT BEWERBEN"
        title="Machen Sie den ersten Schritt in richtung Zukunft"
        text="Vervollständigen Sie Ihre Bewerbung in nur wenigen Minuten."
        styleType={"light"}
      />
      <Form />
      <FootTop />
    </>
  );
};

export default CourseForm;
