import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Agents from "./pages/Agents";
import Projects from "./pages/Projects";
import Navbar from "./components/common/Navbar";
import FullScreenNav from "./components/common/FullScreenNav";

function App() {
  return (
    <div>
            <Navbar></Navbar>
<FullScreenNav></FullScreenNav>

      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/agents" element={<Agents></Agents>}></Route>
        <Route path="/projects" element={<Projects></Projects>}></Route>
      </Routes>
    </div>
  );
}

export default App;
