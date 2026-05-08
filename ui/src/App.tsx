import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CipherPage from './pages/CipherPage';
import About from './pages/About';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cipher/:name" element={<CipherPage />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
