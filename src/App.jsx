import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Requirements from "./pages/Requirements";



function App() {
  return (
    <div>
      <Routes>
        
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/requirements" element={<Requirements />} />
        
      
      </Routes>
    </div>
  );
}

export default App;