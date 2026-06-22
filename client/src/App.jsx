import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Settings from './pages/Settings.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/"         element={<Dashboard />} />
        <Route path="/settings" element={<Settings />}  />
      </Routes>
    </>
  );
}
