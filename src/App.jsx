import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#eff6fd]">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* 404 fallback */}
          <Route path="*" element={
            <div className="flex flex-col items-center py-20 text-accent">
              <h1 className="text-4xl font-bold mb-4">404</h1>
              <p className="text-lg">Sorry, the page you're looking for doesn't exist.</p>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
