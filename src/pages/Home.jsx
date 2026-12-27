import { Link } from "react-router-dom";
import {
  FaNewspaper,
  FaFolderOpen,
  FaPenNib,
  FaUsers,
  FaSun,
  FaUser,
  FaMountainSun,
  FaSliders,
  FaCamera,
} from "react-icons/fa6";
import Hero, { Head, Stats } from "../components/Hero";
import PostCard from "../components/PostCard";
import { posts, categories } from "../data";

const icons = [FaSun, FaUser, FaMountainSun, FaSliders, FaCamera];

// عدد الكتاب من غير تكرار
const authors = new Set(posts.map((p) => p.author.name)).size;

const stats = [
  [FaNewspaper, posts.length, "مقالة"],
  [FaUsers, "+10 ألف", "قارئ"],
  [FaFolderOpen, categories.length, "تصنيفات"],
  [FaPenNib, authors, "كاتب"],
];

export default function Home() {
  // أحدث 3 مقالات حسب التاريخ
  const latest = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  // أول 3 مقالات مميزة
  const featured = posts.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <Hero
        badge="مرحباً بك في عدسة"
        title="اكتشف"
        accent="فن التصوير الفوتوغرافي"
        text="انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير."
      >
        <div className="row center">
          <Link to="/blog" className="btn">
            استكشف المقالات ←
          </Link>
          <Link to="/about" className="btn ghost">
            اعرف المزيد
          </Link>
        </div>
        <Stats items={stats} />
      </Hero>

      <section>
        <Head
          badge="مميز"
          title="مقالات مختارة"
          text="محتوى منتقى لبدء رحلة تعلمك"
        />
        <div className="list featured">
          {featured.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </section>

      <section className="alt">
        <Head
          badge="التصنيفات"
          title="استكشف حسب الموضوع"
          text="اعثر على محتوى مصمم حسب اهتماماتك"
        />
        <div className="cols">
          {categories.map((c, i) => {
            const Icon = icons[i % icons.length];
            const count = posts.filter((p) => p.category === c).length;

            return (
              <Link key={c} className="box" to={`/blog?category=${c}`}>
                <Icon />
                <b>{c}</b>
                <small>{count} مقالة</small>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <Head
          badge="جديد"
          title="أحدث المقالات"
          text="محتوى جديد طازج من المطبعة"
        />
        <div className="grid">
          {latest.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
