import React from "react";
import Mission from "./components/mission";
import Join from "./components/join";
import Focus from "./components/focus";
import Services from "./components/services";
import News from "./components/news";
import ContactSec from "@/components/contactSec/contactSec";
import Faq from "./components/faq";
import Work from "./components/work";
import Celebrants from "./components/celebrants";

const Home = () => {
  return (
    <>
      <Mission />
      <Work />
      <Celebrants />
      <Join />
      <Faq />
      <Focus />
    </>
  );
};

export default Home;
