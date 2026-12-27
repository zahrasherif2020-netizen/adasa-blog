import { Link, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import PostCard from "../components/PostCard";
import NotFound from "./NotFound";
import { posts } from "../data";

export default function BlogDetails() {
  // بناخد الـ slug من الـ URL وندور على التدوينة
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <NotFound />;

  const related = posts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <>
      <article>
        <Link to="/blog">الرجوع للمدونة</Link>
        <h1>{post.title}</h1>

        <div className="author">
          <img src={post.author.avatar} alt="" />
          <div>
            <strong>{post.author.name}</strong>
            <br />
            <small>{post.author.role}</small>
          </div>
        </div>

        <small>
          {post.category}، {post.date}، {post.readTime}
        </small>

        <img src={post.image} alt="" />
        <Markdown>{post.content}</Markdown>

        <div className="row">
          {post.tags.map((t) => (
            <Link
              key={t}
              className="chip"
              to={`/blog?q=${encodeURIComponent(t)}`}
            >
              {t}
            </Link>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section>
          <h2>تدوينات مشابهة</h2>
          <div className="grid">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
