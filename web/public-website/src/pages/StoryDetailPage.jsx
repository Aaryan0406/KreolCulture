import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getStoryBySlug } from "../lib/api.js";

export default function StoryDetailPage() {
  const { slug } = useParams();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getStoryBySlug(slug)
      .then((result) => { if (active) setStory(result.data); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);

  if (loading) return <section className="state-card detail-state">Loading story…</section>;
  if (error) return <section className="state-card error detail-state" role="alert"><h1>Unable to load story</h1><p>{error}</p><Link to="/">Back to stories</Link></section>;
  if (!story) return null;

  return (
    <article className="article page-shell">
      <Link className="back-link" to="/">← All stories</Link>
      <p className="eyebrow">{story.category || "Community"}</p>
      <h1>{story.title}</h1>
      <div className="article-meta">By {story.author || "Editorial Team"} · {story.publishedAt || ""}</div>
      {story.excerpt && <p className="article-lead">{story.excerpt}</p>}
      <div className="article-content">{story.content}</div>
    </article>
  );
}
