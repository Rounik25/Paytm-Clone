import { Routes, Route } from "react-router-dom"
import { Navbar } from "./Navbar"
import { HomePage } from "./HomePage"

function App() {

  return (
    <div className="flex gap-5 flex-col bg-slate-100">
      <div className="bg-white sm:h-16 h-23 w-full flex justify-center shadow-lg">
        <Navbar />
      </div>
      <main className="">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      <div className="flex h-100 bg-white"> I am Footer</div>
    </div>
  )
}

export default App
