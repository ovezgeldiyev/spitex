import React from "react";
import Header from "../components/header/header";
import Footer from "@/components/footer/footer";
import { Route, Routes } from "react-router-dom";
import Academy from "./pages/academy/academy";
import CourseDetail from "./pages/course-detail/course-detail";
import CourseForm from "./pages/course-form/course-form";
import EventForm from "./pages/event-form/event-form";
import Success from "./pages/success/success";
import Team from "./pages/team/team";
import Contact from "./pages/contact/contact";
import ContactAnonymous from "./pages/contact-anonymous/contact-anonymous";

const SubDomain = () => {
  return (
    <>
      <Header />
      <main className="main light">
        <Routes>
          <Route path="/" element={<Academy />} />
          <Route path="/course-detail" element={<CourseDetail />} />
          <Route path="/course-form" element={<CourseForm />} />
          <Route path="/event-form" element={<EventForm />} />
          <Route path="/success" element={<Success />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact-anonymous" element={<ContactAnonymous />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default SubDomain;
