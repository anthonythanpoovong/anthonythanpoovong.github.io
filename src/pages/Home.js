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
            {sections.map((section, index) => (
              <li key={section.name}>
                <Link
                  to={section.path}
                  className={index === selected ? "is-selected" : undefined}
                  onMouseEnter={() => setSelected(index)}
                  onFocus={() => setSelected(index)}
                >
                  {section.label}
                </Link>
              </li>
            ))}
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
        {links.map(({ name, label, Icon, href }) => (
          <a key={name} href={href} aria-label={label} title={label}>
            <Icon aria-hidden="true" />
          </a>
        ))}
      </footer>
    </>
  );
}

export default Home;
