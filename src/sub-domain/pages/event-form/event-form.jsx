import FootTop from "@/components/foot-top/foot-top";
import Intro from "@/components/intro/intro";
import React from "react";
import Form from "./components/form";

const EventForm = () => {
  return (
    <>
      <Intro
        subtitle="JETZT BEWERBEN"
        title="Spitex Cura Akademie Informationsveranstaltung"
        text="Kommen Sie zu uns, um mehr über unsere Kurse zu erfahren, die Dozenten zu treffen und unser Ausbildungszentrum in Zürich zu besichtigen."
        styleType={"light"}
      />
      <Form />
      <FootTop />
    </>
  );
};

export default EventForm;
