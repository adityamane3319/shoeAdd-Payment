import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Payment from "./components/Payment";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/payment" element={<Payment />} />
    </Routes>
  );
}

export default App;