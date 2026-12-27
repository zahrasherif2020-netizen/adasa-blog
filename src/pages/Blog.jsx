import { useSearchParams } from "react-router-dom";
import { FaTableCellsLarge, FaList } from "react-icons/fa6";
import Hero from "../components/Hero";
import PostCard from "../components/PostCard";
import { posts, categories } from "../data";

const PER_PAGE = 6;

const views = [
  ["grid", "شبكة", FaTableCellsLarge],
  ["list", "قائمة", FaList],
];

export default function Blog() {
  // الحالة كلها في الـ URL: الرجوع للخلف ومشاركة الرابط شغالين
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const view = params.get("view") ?? "grid";

  // 1) الفلترة بالتصنيف والبحث
  const filtered = posts.filter((p) => {
    const text = `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase();
    const matchesCategory = !category || p.category === category;
    const matchesSearch = text.includes(q.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 2) الـ Pagination
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(params.get("page")) || 1));
  const shown = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // 3) تحديث الـ URL
  function update(key, value) {
    const next = new URLSearchParams(params);

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    // أي بحث أو فلتر جديد يرجّعنا لأول صفحة
    if (key === "q" || key === "category") {
      next.delete("page");
    }

    setParams(next, { replace: key === "q" });
  }

  return (
    <>
      <Hero
        badge="مدونتنا"
        title="استكشف"
        accent="مقالاتنا"
        text="اكتشف الدروس والرؤى وأفضل الممارسات"
      />

      <div className="toolbar">
        <input
          type="search"
          placeholder="ابحث في المقالات..."
          aria-label="بحث"
          value={q}
          onChange={(e) => update("q", e.target.value)}
        />

        <div className="row">
          {["", ...categories].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => update("category", c)}
            >
              {c || "جميع المقالات"}
            </button>
          ))}
        </div>
      </div>

      <section>
        <div className="bar">
          <span>
            عرض <b>{filtered.length}</b> مقالة
          </span>

          <div className="row">
            {views.map(([v, label, Icon]) => (
              <button
                key={v}
                aria-label={label}
                aria-pressed={view === v}
                onClick={() => update("view", v)}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>

        {shown.length ? (
          <div className={view === "list" ? "list" : "grid"}>
            {shown.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        ) : (
          <p>مفيش نتائج. جرّب كلمة تانية أو اختار كل التصنيفات.</p>
        )}

        {pages > 1 && (
          <div className="row pager">
            <button
              disabled={page === 1}
              onClick={() => update("page", String(page - 1))}
            >
              السابق
            </button>

            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                aria-pressed={n === page}
                onClick={() => update("page", String(n))}
              >
                {n}
              </button>
            ))}

            <button
              disabled={page === pages}
              onClick={() => update("page", String(page + 1))}
            >
              التالي
            </button>
          </div>
        )}
      </section>
    </>
  );
}
