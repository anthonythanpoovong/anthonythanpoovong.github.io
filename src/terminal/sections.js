import {
  FaEnvelope,
  FaFileContract,
  FaGithub,
  FaLinkedin,
  FaUserShield,
} from "react-icons/fa";

export const sections = [
  { name: "about", label: "About", path: "/about" },
  { name: "projects", label: "Projects", path: "/projects" },
  { name: "experience", label: "Experience", path: "/experience" },
  { name: "resume", label: "Resume", path: "/resume" },
];

export const links = [
  {
    name: "github",
    label: "GitHub",
    Icon: FaGithub,
    href: "https://github.com/anthonythanpoovong",
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    Icon: FaLinkedin,
    href: "https://www.linkedin.com/in/anthony-thanpoovong/",
  },
  {
    name: "email",
    label: "Email",
    Icon: FaEnvelope,
    href: "mailto:thanpoovong84@gmail.com",
  },
  {
    name: "terms",
    label: "Terms",
    Icon: FaFileContract,
    href: "/cutroom/terms/",
  },
  {
    name: "privacy",
    label: "Privacy",
    Icon: FaUserShield,
    href: "/cutroom/privacy/",
  },
];
