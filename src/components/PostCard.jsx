import { Link } from "react-router-dom";
import { FaArrowLeft, FaClock } from "react-icons/fa6";

export const arDate = (d) =>
  new Date(d).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="card">
      <div className="pic">
        <img src={post.image} alt="" loading="lazy" />
        <span>{post.category}</span>
      </div>

      <div className="body">
        <small>
          <FaClock /> {post.readTime} • {arDate(post.date)}
        </small>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>

        <div className="author">
          <img src={post.author.avatar} alt="" />
          <div>
            <b>{post.author.name}</b>
            <small>{post.author.role}</small>
          </div>
          <i>
            <FaArrowLeft />
          </i>
        </div>
      </div>
    </Link>
  );
}
