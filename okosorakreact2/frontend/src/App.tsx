import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { SmartwatchesPage } from "./components/SmartwatchesPage";
import { UsersPage } from "./components/UsersPage";
import { HomePage } from "./components/HomePage";

export function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">Okosórák</Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
            data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Kezdőlap</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/smartwatches">Órák</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/users">Felhasználók</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/smartwatches" element={<SmartwatchesPage />} />
          <Route path="/users" element={<UsersPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
