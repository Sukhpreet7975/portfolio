import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Splity from "./pages/Splity"
import AmazonClone from "./pages/AmazonClone"
import CPUScheduler from "./pages/CPUScheduler"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects/splity" element={<Splity />} />
      <Route path="/projects/amazon-clone" element={<AmazonClone />} />
      <Route path="/projects/cpu-scheduler" element={<CPUScheduler />} />
    </Routes>
  )
}

export default App