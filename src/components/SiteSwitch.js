import React from "react";
import "./SiteSwitch.css";

// A plain link, not a router <Link>: /ugc/ is a standalone page in public/ugc.
function SiteSwitch() {
  return (
    <a
      href="/ugc/"
      className="site-switch"
      aria-label="Switch to Anthony's UGC creator site"
    >
      <span className="site-switch-on">Dev</span>
      <span>UGC</span>
    </a>
  );
}

export default SiteSwitch;
