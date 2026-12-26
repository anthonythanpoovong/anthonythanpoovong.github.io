// The interface scale chosen in index.css, for the parts drawn by script.
export function readScale() {
  return Number(
    getComputedStyle(document.documentElement).getPropertyValue("--scale"),
  );
}
