import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Tabla from "./components/Tabla";
import Cards from "./components/Cards";
import NavigationBar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tabla" element={<Tabla />} />
        <Route path="/cards" element={<Cards />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;