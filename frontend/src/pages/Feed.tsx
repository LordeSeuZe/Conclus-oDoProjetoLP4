import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { Post } from "../types";

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Post[]>("/posts/all")
      .then((data) => setPosts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="info">Carregando...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <div className="page-header">
        <h1>Feed</h1>
        <p className="subtitle">Publicações recentes da comunidade</p>
      </div>

      {posts.length === 0 && (
        <p className="info">Nenhum post publicado ainda.</p>
      )}

      <div className="post-list">
        {posts.map((post) => (
          <article key={post.id} className="card">
            <h2>{post.title}</h2>
            <p>{post.content}</p>
            <div className="card-footer">
              <small>por {post.author?.name ?? "Anônimo"}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}