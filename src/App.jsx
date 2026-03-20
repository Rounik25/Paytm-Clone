import { Routes, Route } from "react-router-dom"
import { Navbar } from "./Navbar"
import { HomePage } from "./HomePage"

function App() {

  return (
    <div>
      <div className="bg-white sm:h-16 h-23 w-full flex justify-center shadow-lg">
        <Navbar />
      </div>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
