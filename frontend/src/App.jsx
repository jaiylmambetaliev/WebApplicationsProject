import JobList from './pages/JobList'
import CustomerPage from './pages/CustomerPage'
import ProducerForm from './pages/ProducerForm'
import ProducerDetail from './pages/ProducerDetail'
import ProducerList from './pages/ProducerList'
import { Link, Route, Routes } from 'react-router-dom'

function Home() {
  return (
      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="card-title">Agora</h1>
          <p className="card-text">
            A simple service marketplace where admins manage producers,
            producers update their status, and customers create jobs.
          </p>
        </div>
      </div>
  )
}

function Placeholder({ title }) {
  return (
      <div className="card shadow-sm">
        <div className="card-body">
          <h2>{title}</h2>
          <p>This page will be built next.</p>
        </div>
      </div>
  )
}

export default function App() {
  return (
      <>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
          <div className="container">
            <Link className="navbar-brand" to="/">Agora</Link>

            <div className="navbar-nav">
              <Link className="nav-link" to="/producers">Producers</Link>
              <Link className="nav-link" to="/jobs">Jobs</Link>
              <Link className="nav-link" to="/customer">Customer</Link>
            </div>
          </div>
        </nav>

        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
              <Route path="/producers" element={<ProducerList />} />
              <Route path="/producers/new" element={<ProducerForm />} />
              <Route path="/producers/:id" element={<ProducerDetail />} />
              <Route path="/producers/:id/edit" element={<ProducerForm />} />
              <Route path="/jobs" element={<JobList />} />
              <Route path="/customer" element={<CustomerPage />} />
          </Routes>
        </main>
      </>
  )
}