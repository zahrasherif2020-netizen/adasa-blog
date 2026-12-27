import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router-dom'
import {
  FaCamera,
  FaMagnifyingGlass,
  FaXTwitter,
  FaGithub,
  FaLinkedin,
  FaYoutube,
} from 'react-icons/fa6'
import { siteInfo, categories } from '../data'

const links = [
  ['/', 'الرئيسية'],
  ['/blog', 'المدونة'],
  ['/about', 'من نحن'],
]

const icons = {
  twitter: FaXTwitter,
  github: FaGithub,
  linkedin: FaLinkedin,
  youtube: FaYoutube,
}

export default function Layout() {
  return (
    <>
      <header>
        <Link to="/" className="logo">
          <FaCamera />
          
          <span>
            <b>{siteInfo.name}</b>
            <small>{siteInfo.tagline}</small>
          </span>
          <strong style={{ color: '#ff6900' }}>Made by youssef</strong>
        </Link>

        <nav>
          
          {links.map(([to, t]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {t}
            </NavLink>
          ))}
        </nav>

        <div className="row">
          <Link to="/blog" aria-label="بحث" className="icon">
            <FaMagnifyingGlass />
          </Link>
          <Link to="/blog" className="btn">
            ابدأ القراءة
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div>
          <h3>{siteInfo.name}</h3>
          <p>{siteInfo.description}</p>
          <div className="row">
            {Object.entries(siteInfo.social).map(([k, url]) => {
              const Icon = icons[k]
              return (
                Icon && (
                  <a key={k} className="icon" href={url} aria-label={k}>
                    <Icon />
                  </a>
                )
              )
            })}
          </div>
        </div>

        <div>
          <h3>استكشف</h3>
          {links.map(([to, t]) => (
            <Link key={to} to={to}>
              {t}
            </Link>
          ))}
        </div>

        <div>
          <h3>التصنيفات</h3>
          {categories.map((c) => (
            <Link key={c} to={`/blog?category=${c}`}>
              {c}
            </Link>
          ))}
        </div>
      </footer>

      <ScrollRestoration />
    </>
  )
}