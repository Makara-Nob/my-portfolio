import './App.css';
import Header from './Layout/Header';
import Main from './Layout/Main';
import Footer from './Layout/Footer';

function App() {
  return (
    <div className="text-center min-h-screen flex flex-col">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
