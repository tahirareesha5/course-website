import { Routes, Route } from "react-router-dom";
import Home from "./home/page";
function App() {
  return (
    <>
      <Routes>
        {/* Existing routes */}
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
