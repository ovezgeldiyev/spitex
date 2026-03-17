import React from "react";
import TeamSec from "./components/teamSec";
import Intro from "@/components/intro/intro";

const Team = () => {
  return (
    <>
      <Intro
        subtitle="Unser Team"
        title="Ihre Stärke im Alltag"
        text="Lernen Sie die Personen kennen, die Sie begleiten, unterstützen und pflegen."
        styleType={"light"}
      />
      <TeamSec />
    </>
  );
};

export default Team;
