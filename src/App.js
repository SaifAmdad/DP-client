import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Members from "./components/Members";
import Home from "./components/Home";
import About from "./components/About";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import DPState from "./context/DPState";
import Deposits from "./components/Deposits";
import MembersProfile from "./components/MembersProfile";
import Profile from "./components/deposits/Profile";
import Expences from "./components/Expences";

function App() {
  return (
    <DPState>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/members" element={<Members />} />
          <Route path="/members/profile" element={<MembersProfile />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/deposits" element={<Deposits />} />
          <Route path="/deposits/profile" element={<Profile />} />
          <Route path="/expences" element={<Expences />} />
        </Routes>
        <Footer />
      </Router>
    </DPState>
  );
}

export default App;
