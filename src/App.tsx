import { Routes, Route } from "react-router-dom";
import { Container } from "@mui/material";
import Home from "./containers/Home/Home";
import About from "./containers/About/About";
import Contacts from "./containers/Contacts/Contacts";
import './App.css'
import Footer from "./components/Footer.tsx";
import Navbar from "./components/Navbar.tsx";

const App = () => {
  return (
      <div className="container">
          <header>
              <Navbar />
          </header>
          <main>
              <Container sx={{ mt: 4, mb: 4 }}>
                  <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contacts" element={<Contacts />} />
                  </Routes>
              </Container>
          </main>
          <footer>
            <Footer />
          </footer>
      </div>
  )
};

export default App
