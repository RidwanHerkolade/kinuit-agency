import { BrowserRouter } from 'react-router-dom';
import { AppContextProvider } from './context/AppContext';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Nav/Navbar';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <BrowserRouter>
      <AppContextProvider>
        <div className="min-h-screen bg-dark-950">
          <Navbar />
          <AppRoutes />
          <Footer />
        </div>
      </AppContextProvider>
    </BrowserRouter>
  );
}

export default App;
