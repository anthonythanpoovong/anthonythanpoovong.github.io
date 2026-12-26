import { useEffect, useState } from "react";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import { setEnabled, unlock } from "./player";

const KEY = "sound";

// Storage throws where a visitor blocks site data. Sound then just starts on.
function readChoice() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

function saveChoice(on) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Not remembered for next time.
  }
}

function SoundToggle() {
  const [on, setOn] = useState(readChoice);

  useEffect(() => {
    setEnabled(readChoice());
    window.addEventListener("click", unlock, true);
    window.addEventListener("keydown", unlock, true);
    return () => {
      window.removeEventListener("click", unlock, true);
      window.removeEventListener("keydown", unlock, true);
    };
  }, []);

  const label = on ? "Turn sound off" : "Turn sound on";
  return (
    <button
      type="button"
      className="sound-toggle"
      aria-label={label}
      title={label}
      onClick={() => {
        saveChoice(!on);
        setEnabled(!on);
        unlock();
        setOn(!on);
      }}
    >
      {on ? (
        <FaVolumeUp aria-hidden="true" />
      ) : (
        <FaVolumeMute aria-hidden="true" />
      )}
    </button>
  );
}

export default SoundToggle;
