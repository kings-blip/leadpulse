import { Routes, Route } from 'react-router-dom'
import SplitView from './pages/SplitView'
import LeadForm from './pages/LeadForm'
import ConsultantDashboard from './pages/ConsultantDashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplitView />} />
      <Route path="/lead" element={<LeadForm />} />
      <Route path="/consultant" element={<ConsultantDashboard />} />
    </Routes>
  )
}

export default App