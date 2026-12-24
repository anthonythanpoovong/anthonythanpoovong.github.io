import React from "react";
import { Col, Row } from "react-bootstrap";
import { AiOutlineConsoleSql } from "react-icons/ai";
import { DiGit, DiJavascript1, DiNodejs, DiReact } from "react-icons/di";
import { FaAws, FaDocker, FaJava, FaLinux, FaPython } from "react-icons/fa";
import {
  SiC,
  SiGo,
  SiGooglecloud,
  SiKubernetes,
  SiMicrosoftazure,
  SiMysql,
  SiPostgresql,
  SiPowerbi,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  ["Java", FaJava],
  ["Python", FaPython],
  ["Go", SiGo],
  ["C", SiC],
  ["SQL", AiOutlineConsoleSql],
  ["MySQL", SiMysql],
  ["JavaScript", DiJavascript1],
  ["TypeScript", SiTypescript],
  ["Tailwind CSS", SiTailwindcss],
  ["React", DiReact],
  ["Linux", FaLinux],
  ["Git", DiGit],
  ["Node.js", DiNodejs],
  ["Docker", FaDocker],
  ["Kubernetes", SiKubernetes],
  ["Power BI", SiPowerbi],
  ["Azure", SiMicrosoftazure],
  ["AWS", FaAws],
  ["Google Cloud", SiGooglecloud],
  ["Supabase", SiSupabase],
  ["PostgreSQL", SiPostgresql],
];

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {skills.map(([name, Icon]) => (
        <Col xs={4} md={2} className="tech-icons" key={name}>
          <Icon title={name} />
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
