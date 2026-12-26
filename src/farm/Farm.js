import { useEffect, useRef } from "react";
import { play } from "../sound/player";
import { createScene } from "./scene";
import "./Farm.css";

// Decoration behind the terminal. onHarvest must be stable between renders.
function Farm({ onHarvest }) {
  const canvas = useRef(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return createScene(canvas.current, { onHarvest, onSound: play, still });
  }, [onHarvest]);

  return <canvas ref={canvas} className="farm" aria-hidden="true" />;
}

export default Farm;
