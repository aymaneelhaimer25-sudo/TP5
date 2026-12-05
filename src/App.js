import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import NavBar from './NavBar';
import About from './About';
import Articles from './Articles';
import NotFound from './NotFound';
import ArticleDetail from './ArticleDetail';
import './App.css';

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
      </Routes>
      
    </>
  );
}

export default App;