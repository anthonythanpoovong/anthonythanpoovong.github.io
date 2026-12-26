import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import Farm from "../farm/Farm";
import SoundToggle from "../sound/SoundToggle";
import { play } from "../sound/player";
import { links, sections } from "./sections";
import SiteSwitch from "./SiteSwitch";
import "./Terminal.css";

const HELP = `Type ${[...sections, ...links].map((item) => item.name).join(", ")} or menu.`;

function Terminal() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const input = useRef(null);
  const [command, setCommand] = useState("");
  const [message, setMessage] = useState("");
  const [selected, setSelected] = useState(0);

  const [harvested, setHarvested] = useState(0);
  const addHarvest = useCallback(() => setHarvested((count) => count + 1), []);

  const isHome = pathname === "/";
  const current = sections.find(
    (section) => section.path === pathname.replace(/\/$/, ""),
  );
  // Enter on an empty prompt runs the suggestion shown in it.
  const suggestion = isHome ? sections[selected].name : "menu";

  const run = (text) => {
    const name = text
      .trim()
      .toLowerCase()
      .replace(/^(cd|open)\s+/, "");
    const section = sections.find((item) => item.name === name);
    const link = links.find((item) => item.name === name);
    setCommand("");
    setMessage("");
    if (section) navigate(section.path);
    else if (link) window.location.assign(link.href);
    else if (name === "menu" || name === "back") navigate("/");
    else if (name === "help" || name === "ls") setMessage(HELP);
    else {
      play("error");
      setMessage(`"${text.trim()}" is not a command. ${HELP}`);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setMessage("");
    document.title = `${current ? `${current.label} | ` : ""}Anthony Thanpoovong`;
  }, [current]);

  // Covers clicks, commands and the browser's back button alike.
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    play(isHome ? "back" : "open");
  }, [pathname, isHome]);

  // On a phone this would open the keyboard over the page.
  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      input.current.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (step && isHome) {
        event.preventDefault();
        play("move");
        setCommand("");
        setSelected(
          (index) => (index + step + sections.length) % sections.length,
        );
        input.current.focus({ preventScroll: true });
      } else if (event.key === "Escape") {
        setCommand("");
        navigate("/");
      } else if (/^[a-z]$/i.test(event.key)) {
        input.current.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isHome, navigate]);

  return (
    <>
      <Farm onHarvest={addHarvest} />
      <div className="terminal">
        <header className="terminal-bar">
          <Link to="/" className="terminal-title">
            anthony.exe
          </Link>
          <SoundToggle />
          <SiteSwitch />
        </header>

        <main className="terminal-screen">
          {current && (
            <div className="terminal-heading">
              <h1>{current.label}</h1>
              <Link to="/" className="button">
                &lt; Menu
              </Link>
            </div>
          )}
          <Outlet context={{ selected, setSelected, harvested }} />
        </main>

        <form
          className="terminal-prompt"
          onSubmit={(event) => {
            event.preventDefault();
            run(command || suggestion);
          }}
        >
          <p className="terminal-message" role="status">
            {message}
          </p>
          <label htmlFor="command">visitor:~$</label>
          <input
            id="command"
            ref={input}
            value={command}
            placeholder={suggestion}
            onChange={(event) => setCommand(event.target.value)}
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck="false"
            enterKeyHint="go"
          />
          <button type="submit" className="button">
            Enter
          </button>
        </form>
      </div>
    </>
  );
}

export default Terminal;
