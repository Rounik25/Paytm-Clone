import { Routes, Route } from "react-router-dom"
import { Navbar } from "./Navbar"
import { HomePage } from "./HomePage"
import { Footer } from "./Footer";

function App() {
  return (
    <div className="h-screen overflow-y-auto flex gap-5 flex-col bg-slate-100 custom-scrollbar">
      <div className="sticky top-0 z-999 bg-white sm:h-15 h-23 w-full flex justify-center shadow-lg">
        <Navbar />
      </div>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rechargeBill/mobileRecharge" element={<HomePage />} />
          <Route path="/rechargeBill/dthRecharge" element={<HomePage />} />
          <Route path="/rechargeBill/fastTagRecharge" element={<HomePage />} />
        </Routes>
      </main>

      <div className="flex bg-white">
        <Footer />
      </div>
    </div>
  );
}

export default App
