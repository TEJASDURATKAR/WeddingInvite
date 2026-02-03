import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppNavbar from "./components/AppNavbar";
import Home from "./pages/Home";
import OurStory from "./pages/OurStory";
import Events from "./pages/Events";
import AppFooter from "./components/AppFooter";
import Gallery from "./pages/Gallery";
// import RSVP from "./pages/RSVP";

function App() {
  return (
    <BrowserRouter>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        {/* <Route path="/rsvp" element={<RSVP />} /> */}
      </Routes>
      <AppFooter/>
    </BrowserRouter>
  );
}

export default App;
