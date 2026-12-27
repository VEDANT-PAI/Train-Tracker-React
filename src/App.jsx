import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { DemoPage } from "@/pages/DemoPage";
import { DocsPage } from "@/pages/DocsPage";
import { HomePage } from "@/pages/HomePage";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
