// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import BranchDetail from "./pages/BranchDetail";
import OtherServices from "./pages/OtherServices";
import OtherPayment from "./pages/OtherPayment";
import Deposits from "./pages/Deposits";
import DepositsDetails from "./pages/DepositsDetails";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        {/* Navbar stays on all pages */}
        <Navbar />

        {/* Page content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/branch/:branchId" element={<BranchDetail />} />
            <Route path="/other-services" element={<OtherServices />} />
            <Route path="/other-payment" element={<OtherPayment />} />
            <Route path="/deposits" element={<Deposits />} />
            <Route path="/deposits/:productId" element={<DepositsDetails />} />
          </Routes>
        </main>

        {/* Footer stays on all pages */}
        <Footer />
      </div>
    </Router>
  );
}
