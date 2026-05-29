import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Furniture from "./pages/Furniture";
import Import from "./pages/Import";
import Export from "./pages/Export";
import Managers from "./pages/Managers";

function App() {

  return (

    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Login />} />

      
        <Route path="/register" element={<Register />} />

    
        <Route path="/dashboard" element={<Dashboard />}>

          <Route path="home" element={<Home />} />

          <Route path="furniture" element={<Furniture />} />

          <Route path="import" element={<Import />} />

          <Route path="export" element={<Export />} />

          <Route path="managers" element={<Managers />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;