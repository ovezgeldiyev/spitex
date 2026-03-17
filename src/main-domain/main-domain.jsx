import React from "react";
import Header from "../components/header/header";
import Footer from "@/components/footer/footer";
import Home from "./pages/home/home";
import { Route, Routes } from "react-router-dom";
import About from "./pages/about/about";
import Team from "./pages/team/team";
import Contact from "./pages/contact/contact";
import ContactAnonymous from "./pages/contact-anonymous/contact-anonymous";
import Blog from "./pages/blog/blog";
import BlogPost from "./pages/blog-post/blog-post";
import Career from "./pages/career/career";
import TermsConditions from "./pages/terms-conditions/terms-conditions";
import PrivacyPolicy from "./pages/privacy-policy/privacy-policy";

const MainDomain = () => {
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact-anonymous" element={<ContactAnonymous />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-post" element={<BlogPost />} />
          <Route path="/career" element={<Career />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default MainDomain;
