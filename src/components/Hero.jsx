export default function Hero({ badge, title, accent, text, children }) {
  return (
    <section className="hero">
      <span className="badge">{badge}</span>
      <h1>
        {title} <em>{accent}</em>
      </h1>
      <p>{text}</p>
      {children}
    </section>
  );
}

export const Head = ({ badge, title, text }) => (
  <div className="head">
    <span className="badge">{badge}</span>
    <h2>{title}</h2>
    <p>{text}</p>
  </div>
);

export const Stats = ({ items }) => (
  <div className="cols stats">
    {items.map(([Icon, n, t]) => (
      <div key={t} className="box">
        <Icon />
        <strong>{n}</strong>
        <small>{t}</small>
      </div>
    ))}
  </div>
);
