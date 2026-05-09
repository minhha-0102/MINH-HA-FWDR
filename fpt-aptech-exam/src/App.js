import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import ObjectSection from './components/ObjectSection';
import SubjectSection from './components/SubjectSection';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <div className="container mt-4">
        <img src="images/baner.png" className="img-fluid w-100" alt="Banner" />
      </div>
      <ObjectSection />
      <SubjectSection />
      <Footer />
    </div>
  );
}
export default App;