import { ProductProvider } from './context/ProductProvider';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import './App.css';

function App() {
  return (
    <ProductProvider>
      <div className='app'>
        <Navbar/>
        <HomePage/>
      </div>
    </ProductProvider>
  );
}

export default App;