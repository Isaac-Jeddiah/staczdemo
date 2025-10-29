import "./App.css";
import Home from "./Home";
import AboutUs from "./Aboutus";
import Services from "./Services";
import TechStack from "./TechStack";
import PortfolioPage from "./Works";
import Footer from "./Footer";
import Contact from "./Contact";
import ContactMessages from "./components/ContactMessages";
import AdminLogin from "./components/AdminLogin";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";

function App() {
  return (
    <div
      className="App"
      style={{ scrollBehavior: "smooth", backgroundColor: "#f6f7e7" }}
    >
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <AboutUs />
                <Services />
                <TechStack />
                <PortfolioPage />
                <Contact />
                <Footer />
              </>
            }
          />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/messages" element={<ContactMessages />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
