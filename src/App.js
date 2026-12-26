import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import UgcRedirect from "./pages/UgcRedirect";
import Terminal from "./terminal/Terminal";
import "./pages/pages.css";

// Carries the PDF viewer, so it only loads when opened.
const Resume = lazy(() => import("./pages/Resume"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/ugc" element={<UgcRedirect />} />
        <Route element={<Terminal />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route
            path="/resume"
            element={
              <Suspense fallback="Loading resume...">
                <Resume />
              </Suspense>
            }
          />
          <Route path="*" element={<p>There is no page at this address.</p>} />
          {/* The address before the redesign. */}
          <Route
            path="/project"
            element={<Navigate to="/projects" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
