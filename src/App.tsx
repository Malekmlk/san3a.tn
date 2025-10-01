import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import EspaceClient from "./pages/EspaceClient";
import Connect from "./pages/Connect";
import Login from "./pages/Login";
import EspaceArtisan from "./pages/EspaceArtisan";
import ConnectClient from "./pages/ConnectClient";
import ClientRegister from "./pages/ClientRegister";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/about" element={<About />} />
        <Route path="/home" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/espace_artisan" element={<EspaceArtisan/>} />
        <Route path="/clientregister" element={<ClientRegister/>}/>
        <Route path="/connectclient" element={<ConnectClient/>} />
        <Route path="/espace_client" element={<EspaceClient />} />

      </Routes>
    </Router>
  );
}

export default App;
