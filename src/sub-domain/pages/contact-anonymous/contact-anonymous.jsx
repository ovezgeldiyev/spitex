import React from "react";
import Intro from "@/components/intro/intro";
import ContactSec from "@/components/contactSec/contactSec";

const ContactAnonymous = () => {
  return (
    <>
      <Intro
        subtitle="Kontaktieren Sie uns"
        title="Senden Sie uns eine anonyme Nachricht"
        text="Haben Sie eine Frage oder ein Anliegen, möchten aber anonym bleiben? Teilen Sie uns einfach mit, was Ihnen auf dem Herzen liegt, keine persönlichen Informationen erforderlich."
          styleType={"light"}
      />
      <ContactSec formType="anonymous" styleType={"light"} />
    </>
  );
};

export default ContactAnonymous;
