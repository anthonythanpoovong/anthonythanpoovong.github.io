import { useEffect } from "react";

// GitHub Pages paths are case-sensitive. Routes are not, so /UGC lands here.
function UgcRedirect() {
  useEffect(() => {
    window.location.replace("/ugc/");
  }, []);
  return null;
}

export default UgcRedirect;
