import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Loggin from "./components/Loggin";
import Dashboard from "./components/Dashboard";
function App() {
   return (
    <Router>
      <Routes>
        <Route path="/" element={<Loggin />} />
        {/* Protect dashboard */}
        <Route
          path="/dashboard"
          element={
              <Dashboard />
          }
        />
      </Routes>
    </Router>
  );
}
export default App;
