
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { CountriesPage } from "./pages/CountriesPage";
import { CountryDetailsPage } from "./pages/CountryDetailsPage";
import { VisitedCountriesPage } from "./pages/VisitedCountriesPage";
import './App.css'


export function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <Link to="/" className="logo">Explore</Link>
        <nav>
          <Link to="/visited">Visited</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<CountriesPage />} />
          <Route path="/countries/:code" element={<CountryDetailsPage />} />
	  <Route path="/visited" element={<VisitedCountriesPage />} />
          
        </Routes>
      </main>
    </BrowserRouter>
  );
}
