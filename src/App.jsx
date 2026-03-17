import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import { useEffect } from "react";
import MainDomain from "./main-domain/main-domain";
import SubDomain from "./sub-domain/sub-domain";
function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Routes>
      <Route path="/*" element={<MainDomain />} />
      <Route path="/sub/*" element={<SubDomain />} />
    </Routes>
  );
}

export default App;
