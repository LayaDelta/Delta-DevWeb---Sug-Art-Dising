import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '@fontsource-variable/jost';
import App from './App';
import './i18n';
import Footer from './components/molecules/Footer/Footer';
import Navbar from './components/molecules/Navbar/Navbar';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <HashRouter>
    <Navbar />
    <App />
    <Footer />
  </HashRouter>
);

