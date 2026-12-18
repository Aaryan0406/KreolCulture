import { Link, Route, Routes } from "react-router-dom";
import StoriesPage from "./pages/StoriesPage.jsx";
import StoryDetailPage from "./pages/StoryDetailPage.jsx";
import "./styles.css";

function Layout() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">Creole <span>Community</span></Link>
        <nav aria-label="Main navigation">
          <Link to="/">Stories</Link>
          <a href="#about">About</a>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<StoriesPage />} />
          <Route path="/stories/:slug" element={<StoryDetailPage />} />
          <Route path="*" element={<section className="state-card"><h1>Page not found</h1><Link to="/">Back to stories</Link></section>} />
        </Routes>
      </main>
      <footer id="about">
        <p>Celebrating Creole culture, voices, and community.</p>
      </footer>
    </>
  );
}

export default function App() {
  return <Layout />;
}
