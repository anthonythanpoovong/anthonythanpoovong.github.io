import GitHubCalendar from "react-github-calendar";
import { readScale } from "../scale";
import {
  SiConfluence,
  SiJira,
  SiMicrosoftteams,
  SiSlack,
  SiTrello,
  SiVisualstudiocode,
} from "react-icons/si";

// Same groups, order and wording as the resume.
const skills = {
  "Languages and frameworks": [
    "Java",
    "Python",
    "Go",
    "C",
    "SQL",
    "MySQL",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS",
    "React",
    "LangChain",
  ],
  Technologies: [
    "Linux",
    "Git",
    "Node.js",
    "Docker",
    "Kubernetes",
    "Power BI",
    "Azure",
    "AWS",
    "GCP",
    "Supabase",
    "PostgreSQL",
    "CI/CD",
    "DevOps",
  ],
};

const tools = [
  ["VS Code", SiVisualstudiocode],
  ["Jira", SiJira],
  ["Confluence", SiConfluence],
  ["Trello", SiTrello],
  ["Slack", SiSlack],
  ["Teams", SiMicrosoftteams],
];

const interests = [
  "Video games",
  "Weight lifting",
  "Running",
  "Trying new food spots",
  "Playing sports",
];

const calendarTheme = {
  level0: "#e3d8cc",
  level1: "#e0aea4",
  level2: "#c4746a",
  level3: "#a03e36",
  level4: "#7a1f1a",
};

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <div className="stack">
      <div className="prose">
        <p>
          I'm a Machine Learning Engineer at TELUS, working on LLM evaluation,
          RAG pipelines and AI agents. Before that, I helped build TELUS's
          Sovereign AI Factory as a Software Engineer.
        </p>
        <p>
          I have a Bachelor of Engineering in Computer Engineering from Toronto
          Metropolitan University. Next up is a Master of Computer Science in
          Artificial Intelligence at Georgia Tech in January 2027.
        </p>
      </div>
      {Object.entries(skills).map(([group, items]) => (
        <section key={group}>
          <h2>{group}</h2>
          <Tags items={items} />
        </section>
      ))}
      <section>
        <h2>Tools I use</h2>
        <ul className="tools">
          {tools.map(([name, Icon]) => (
            <li key={name}>
              <Icon aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Off the clock</h2>
        <Tags items={interests} />
      </section>
      <section>
        <h2>Days I code</h2>
        <div className="calendar">
          <GitHubCalendar
            username="anthonythanpoovong"
            theme={calendarTheme}
            blockRadius={0}
            blockSize={13 * readScale()}
            blockMargin={3 * readScale()}
            fontSize={20 * readScale()}
          />
        </div>
      </section>
    </div>
  );
}

export default About;
