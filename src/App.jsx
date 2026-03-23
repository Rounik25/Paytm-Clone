import { Routes, Route } from "react-router-dom"
import { Navbar } from "./Navbar"
import { HomePage } from "./HomePage"

function App() {
  return (
    <div className="h-screen overflow-y-auto flex gap-5 flex-col bg-slate-100 custom-scrollbar">
      <div className="bg-white sm:h-16 h-23 w-full flex justify-center shadow-lg">
        <Navbar />
      </div>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>

      <div className="flex bg-white">I am Footer</div>
    </div>
  );
}

export default App
