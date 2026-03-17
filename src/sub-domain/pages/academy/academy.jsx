import React from "react";
import Education from "./components/education";
import Practice from "./components/practice";
import Apply from "./components/apply";
import Event from "./components/event";
import Offers from "./components/offers";
import FootTop from "@/components/foot-top/foot-top";

const Academy = () => {
  return (
    <>
      <Education />
      <Practice />
      <Apply />
      <Event />
      <Offers />
      <FootTop />
    </>
  );
};

export default Academy;
