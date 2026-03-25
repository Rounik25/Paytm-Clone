import { Routes, Route } from "react-router-dom";
import { Navbar } from "./Navbar";
import { HomePage } from "./pages/HomePage";
import { Footer } from "./Footer";
import { MobileRecharge } from "./component/RechargeAndBills/MobileRecharge";
import { Navigate } from "react-router-dom";
import { RechargeAndBills } from "./pages/RechargeAndBills";
import { DthRecharge } from "./component/RechargeAndBills/DthRecharge";
import { FasTagRecharge } from "./component/RechargeAndBills/FasTagRecharge";
import { ToBeUpdated } from "./pages/ToBeUpdated";

function App() {
  return (
    <div className="h-screen overflow-y-auto flex flex-col bg-slate-100 custom-scrollbar">
      <div className="sticky top-0 z-50 bg-white sm:h-16 w-full flex justify-center shadow-lg">
        <Navbar />
      </div>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/toBeUpdated" element={<ToBeUpdated />} />

          <Route path="/rechargeBill" element={<RechargeAndBills />}>
            <Route index element={<Navigate to="mobileRecharge" replace />} />
            <Route path="mobileRecharge" element={<MobileRecharge />} />
            <Route path="dthRecharge" element={<DthRecharge />} />
            <Route path="fastTagRecharge" element={<FasTagRecharge />} />
          </Route>
        </Routes>
      </main>

      <div className="flex bg-white">
        <Footer />
      </div>
    </div>
  );
}

export default App
