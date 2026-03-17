import React from "react";
import Intro from "@/components/intro/intro";
import ContactSec from "@/components/contactSec/contactSec";

const Contact = () => {
  return (
    <>
      <Intro
        subtitle="Kontaktieren Sie uns"
        title="Wir freuen uns über ihre Nachricht"
        text="Wir sind hier, um Ihre Fragen zu beantworten und Ihnen bei der Organisation der benötigten Pflege zu helfen."
         styleType={"light"}
      />
      <ContactSec formType="normal" styleType={"light"}/>
    </>
  );
};

export default Contact;
