import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
  import Header from './Components/Layout/Header';
import Footer from './Components/Layout/Footer';

   function Routess() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
export default Routess;