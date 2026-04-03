import { Toaster } from 'react-hot-toast';
import './index.css';
import HomePage from './pages/HomePage';

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <HomePage />
    </>
  );
}

export default App;
