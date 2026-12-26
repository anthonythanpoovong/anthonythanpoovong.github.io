import { Link, useOutletContext } from "react-router-dom";
import { links, sections } from "../terminal/sections";

function Home() {
  const { selected, setSelected, harvested } = useOutletContext();

  return (
    <>
      <div className="home">
        <div className="portrait">
          <div
            className="sprite"
            role="img"
            aria-label="Pixel art of Anthony waving, with a laptop under his arm"
          />
        </div>
        <div className="intro">
          <h1>
            Anthony <span>Thanpoovong</span>
          </h1>
          <p>Machine Learning Engineer at TELUS, based in Toronto.</p>
        </div>
        <nav className="menu" aria-label="Sections">
          <ul>
            {sections.map((section, index) => {
              const props = {
                className: index === selected ? "is-selected" : undefined,
                onMouseEnter: () => setSelected(index),
                onFocus: () => setSelected(index),
              };
              return (
                <li key={section.name}>
                  {section.standalone ? (
                    <a href={section.path} {...props}>
                      {section.label}
                    </a>
                  ) : (
                    <Link to={section.path} {...props}>
                      {section.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="hint">
            <span className="hint-keys">
              Arrow keys or type a name, then press Enter.
            </span>
            <span className="hint-touch">Tap a section to open it.</span>
          </p>
          <p className="hint">
            {harvested
              ? `Crops harvested: ${harvested}`
              : "Try the soil, trees, hens or sun outside."}
          </p>
        </nav>
      </div>
      <footer className="home-links">
        {links.map((link) => (
          <a key={link.name} href={link.href}>
            {link.label}
          </a>
        ))}
        <a href="/cutroom/terms/">Terms</a>
        <a href="/cutroom/privacy/">Privacy</a>
      </footer>
    </>
  );
}

export default Home;
