import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Playing from './components/Playing';
import Music from './components/Music';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-light min-vh-100">
      <Header />
      <div className="py-4">
        <Playing />
        <Music />
      </div>
      <Footer />
    </div>
  );
}
export default App;