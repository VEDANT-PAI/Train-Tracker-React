import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/home";

function App() {
  const routes = [
    {
      name: "home",
      path: "/home",
      element: <Home />,
    },
    {
      name: "github",
      path: "https://github.com/VEDANT-PAI/Train-Tracker-React",
    },
  ];

  return (
    <>
      <div className="container absolute left-2/4 z-10 mx-auto -translate-x-2/4 p-4">
        <Navbar routes={routes} />
      </div>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </>
  );
}

export default App;
