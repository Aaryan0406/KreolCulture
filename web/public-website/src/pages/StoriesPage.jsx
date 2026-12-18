import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStories } from "../lib/api.js";

export default function StoriesPage() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getStories()
      .then((result) => { if (active) setStories(result.data || []); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <div className="page-shell">
      <section className="hero">
        <p className="eyebrow">Culture · Heritage · Community</p>
        <h1>Stories that keep<br /><em>culture alive.</em></h1>
        <p>Discover articles, voices, and experiences celebrating Creole culture and community.</p>
      </section>

      <section className="stories-section">
        <div className="section-heading">
          <div><p className="eyebrow">Explore</p><h2>Latest stories</h2></div>
          <span className="public-label">Open to everyone</span>
        </div>

        {loading && <div className="state-card">Loading stories…</div>}
        {error && <div className="state-card error" role="alert">{error}</div>}
        {!loading && !error && stories.length === 0 && <div className="state-card">No stories have been published yet.</div>}

        <div className="story-grid">
          {stories.map((story) => (
            <article className="story-card" key={story.id || story.slug}>
              <p className="story-category">{story.category || "Community"}</p>
              <h3><Link to={`/stories/${story.slug}`}>{story.title}</Link></h3>
              <p className="story-excerpt">{story.excerpt}</p>
              <div className="story-meta">
                <span>{story.author || "Editorial Team"}</span>
                <Link className="read-link" to={`/stories/${story.slug}`}>Read story ↗</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
