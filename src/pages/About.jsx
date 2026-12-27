import { Link } from "react-router-dom";
import {
  FaUsers,
  FaNewspaper,
  FaPenNib,
  FaBookOpen,
  FaBullseye,
  FaBolt,
  FaHandshake,
  FaRotate,
} from "react-icons/fa6";
import Hero, { Head, Stats } from "../components/Hero";
import { posts, siteInfo } from "../data";

// كل كاتب مرة واحدة من غير تكرار
const team = [...new Map(posts.map((p) => [p.author.name, p.author])).values()];

const values = [
  [FaBullseye, "الجودة أولاً", "محتوى مدروس ومكتوب بخبرة"],
  [FaBolt, "تركيز عملي", "أمثلة واقعية تطبقها اليوم"],
  [FaHandshake, "المجتمع", "تعلم مع آلاف المصورين"],
  [FaRotate, "دائماً محدث", "أحدث الاتجاهات والممارسات"],
];

const stats = [
  [FaUsers, "+2 مليون", "قارئ شهرياً"],
  [FaNewspaper, "+500", "مقالة منشورة"],
  [FaPenNib, "+50", "كاتب خبير"],
  [FaBookOpen, "+15", "تصنيف"],
];

export default function About() {
  return (
    <>
      <Hero
        badge="من نحن"
        title="مهمتنا هي"
        accent="الإعلام والإلهام"
        text={siteInfo.description}
      >
        <Stats items={stats} />
      </Hero>

      <section className="alt">
        <Head
          badge="قيمنا"
          title="قيمنا"
          text="المبادئ التي توجه كل ما نقوم بإنشائه"
        />
        <div className="cols">
          {values.map(([Icon, t, d]) => (
            <div key={t} className="box mid">
              <Icon />
              <b>{t}</b>
              <small>{d}</small>
            </div>
          ))}
        </div>
      </section>

      <section>
        <Head
          badge="فريقنا"
          title="تعرف على كتابنا"
          text="مصورون وكتاب شغوفون بمشاركة معرفتهم"
        />
        <div className="grid">
          {team.map((a) => (
            <div key={a.name} className="box mid">
              <img src={a.avatar} alt="" />
              <b>{a.name}</b>
              <em>{a.role}</em>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>لديك أسئلة؟ دعنا نتحدث!</h2>
        <div className="row center">
          <a className="btn dark" href={`mailto:${siteInfo.email}`}>
            تواصل معنا
          </a>
          <Link className="btn ghost" to="/blog">
            تصفح المقالات
          </Link>
        </div>
      </section>
    </>
  );
}
