import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="hero">
      <h1>
        <em>404</em>
      </h1>
      <p>الصفحة دي مش موجودة.</p>
      <Link className="btn" to="/">
        ارجع للرئيسية
      </Link>
    </section>
  );
}
