import administration from "../Assets/Projects/admin.png";
import LLM from "../Assets/Projects/ai.png";
import bank from "../Assets/Projects/bank.png";
import basketball from "../Assets/Projects/basketball.png";
import bookstore from "../Assets/Projects/book-shop.png";
import discord from "../Assets/Projects/discord.png";
import editrace from "../Assets/Projects/editrace.svg";
import doorlock from "../Assets/Projects/keypad.png";
import analysis from "../Assets/Projects/prison.png";
import recognize from "../Assets/Projects/recognize.png";
import resume from "../Assets/Projects/resume_2.png";
import Satellite from "../Assets/Projects/satellite.png";
import tictactoe from "../Assets/Projects/tic-tac-toe.png";
import ticket from "../Assets/Projects/ticket.png";

const projects = [
  {
    image: LLM,
    title: "Just Send The Table To The LLM",
    description: (
      <ul>
        <li>
          Full-stack application that uses LLMs to preprocess CSV and JSON
          files for summaries and interactive visualizations from open-ended
          prompts
        </li>
        <li>
          Uses LangChain to run GPT-4o and Gemini 1.5 Flash side by side for
          different use cases
        </li>
        <li>
          Led the interactive visualizations and LLM integration team to a
          response time of 1 second
        </li>
      </ul>
    ),
    skills: [
      "GPT-4o",
      "Gemini 1.5 Flash",
      "LangChain",
      "Tailwind CSS",
      "NextJS",
      "FastAPI",
      "PostgreSQL",
      "AWS",
    ],
    status: "Completed",
    github: "https://github.com/TabularLLM",
  },
  {
    image: editrace,
    title: "Editrace",
    description: (
      <ul>
        <li>
          Reverse-engineers short-form videos into editable templates, and
          rebuilds them in DaVinci Resolve, Premiere Pro, Final Cut Pro and
          CapCut in under 2 minutes
        </li>
        <li>
          RAG template assistant with hybrid pgvector and full-text retrieval
          over editor docs
        </li>
        <li>
          Remote MCP server plus a local "Bridge", so clients like Claude and
          Cursor can apply templates directly in the editor
        </li>
      </ul>
    ),
    skills: [
      "NextJS",
      "TypeScript",
      "Supabase",
      "Python",
      "MCP",
      "Stripe",
      "OpenTimelineIO",
      "RAG",
    ],
  },
  {
    image: Satellite,
    title: "Satellite Monitoring System",
    description: (
      <ul>
        <li>
          Keeps track of the number of clients within a given service area,
          peak usage times of the system, and key logs of satellites in orbit.
        </li>
        <li>
          The backend portion is a combination of FastAPI application
          utilizing websockets for real-time data, RabbitMQ to handle logs,
          MongoDB for storage.
        </li>
      </ul>
    ),
    skills: [
      "Python",
      "FastAPI",
      "MongoDB",
      "Docker",
      "Kubernetes",
      "React",
      "JavaScript",
      "TypeScript",
      "NextJS",
      "Tailwind CSS",
      "Azure",
      "RabbitMQ",
    ],
    status: "Completed",
    github:
      "https://github.com/anthonythanpoovong/Satellite-Monitoring-System",
  },
  {
    image: recognize,
    title: "Road Sign Recognition",
    description: (
      <ul>
        <li>
          Manipulating a Yolov8 model to recognize road signs in real-time
        </li>
        <li>The project aims to have an accuracy of 80%</li>
        <li>
          Designing and training a deep-learning model to classify different
          road signs from different angles, weather conditions, and lighting
        </li>
        <li>
          Enables autonomous vehicles to recognize and respond accordingly to
          road signs
        </li>
      </ul>
    ),
    skills: [
      "Python",
      "FastAPI",
      "OpenCV",
      "TensorFlow",
      "React",
    ],
    status: "Completed",
    github: "https://github.com/anthonythanpoovong/Road-Sign-Tracker",
  },
  {
    image: ticket,
    title: "Customer Support Ticketing System",
    description: (
      <ul>
        <li>
          Submit a Ticket: Allows clients to submit a technical or
          reward-related support request
        </li>
        <li>
          Real-time Tracking: Allows clients to track the status of their
          support tickets in real-time
        </li>
        <li>
          Real-time Chat: Provide real-time chat to clients for quick support
          solutions
        </li>
        <li>
          Administrator Management: Allows administrators to assign support
          agents and manage requests
        </li>
      </ul>
    ),
    skills: [
      "Python",
      "FastAPI",
      "MongoDB",
      "React",
      "TypeScript",
    ],
    status: "Completed",
    github:
      "https://github.com/anthonythanpoovong/BizPoints-Customer-Support-Ticketing-System",
  },
  {
    image: bank,
    title: "Secure Banking System",
    description: (
      <ul>
        <li>RSA used for key exchange & AES for secure communication</li>
        <li>Create new accounts with unique account numbers</li>
        <li>
          Persist balances even after server restarts via transaction log
        </li>
        <li>Deposit, withdraw, and check balance functionalities</li>
        <li>TCP socket-based communication between client and server</li>
      </ul>
    ),
    skills: ["Python"],
    status: "Completed",
    github: "https://github.com/anthonythanpoovong/Secure-Banking-Protocol",
  },
  {
    image: discord,
    title: "Full Stack Discord Clone",
    description: (
      <ul>
        <li>
          Replicating the discord application both front-end and back-end
        </li>
        <li>Users are able to login and message other people</li>
        <li>These messages are stored on the user's account</li>
        <li>Users are able to create servers and group chats as well</li>
      </ul>
    ),
    skills: [
      "JavaScript",
      "MongoDB",
      "MySQL",
      "React",
      "Tailwind CSS",
      "CSS3",
      "Prisma",
      "TypeScript",
      "Git",
    ],
    status: "Planning Phase",
    github: "https://github.com/anthonythanpoovong/MERN-Discord-Clone",
  },
  {
    image: basketball,
    title: "NBA Sports Betting Analysis Application",
    description: (
      <ul>
        <li>Predicts odds for a player's points, assists, and rebounds</li>
        <li>Analyzes team vs team predictions</li>
        <li>Frontend implemented with Javascript, React, Tailwind</li>
        <li>Machine Learning using a supervised dataset with Python</li>
      </ul>
    ),
    skills: [
      "Python",
      "Node.js",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "CSS3",
      "Heroku",
      "Git",
      "MySQL",
    ],
    status: "Prototype Stage",
    github:
      "https://github.com/anthonythanpoovong/NBA-Sports-Betting-Analysis-App",
  },
  {
    image: resume,
    title: "Resumeholic",
    description: (
      <ul>
        <li>Resume-building web application</li>
        <li>
          Users can login, create, edit and save resumes with their registered
          account
        </li>
        <li>
          Built upon previous knowledge of Servlets, Forms and N-tier
          architecture
        </li>
        <li>Implemented with Java, HTML, Docker, Kubernetes</li>
        <li>Microservices deployed on Google Cloud</li>
      </ul>
    ),
    skills: [
      "Java",
      "HTML5",
      "CSS3",
      "Docker",
      "Kubernetes",
    ],
    status: "Completed",
    github: "https://github.com/Resumeholic/resumeholic-prototype",
  },
  {
    image: bookstore,
    title: "Book Store",
    description: (
      <ul>
        <li>
          A book store application that allows customers to purchase books
          from a catalog using checkboxes
        </li>
        <li>Owners can add books and adjust prices</li>
        <li>Used a hashmap to store the books</li>
        <li>Built with Java and Java FXML for GUI</li>
      </ul>
    ),
    skills: ["Java"],
    status: "Completed",
    github: "https://github.com/anthonythanpoovong/BookStore-App",
  },
  {
    image: administration,
    title: "Better RAMSS",
    description: (
      <ul>
        <li>University student administration system</li>
        <li>Students view personal info, fees, courses, and grades</li>
        <li>Admins manage students, professors, and grades</li>
        <li>Built with Oracle Apex and SQL</li>
      </ul>
    ),
    status: "Completed",
    skills: ["SQL", "Oracle"],
    github:
      "https://github.com/anthonythanpoovong/University-Administration-System",
    demo:
      "https://apex.oracle.com/pls/apex/r/ramss/better-ramss/login?session=14818000220722",
  },
  {
    image: tictactoe,
    title: "Tic-Tac-Toe",
    description: (
      <ul>
        <li>1 or 2-player Tic-Tac-Toe game</li>
        <li>If one player, user versus an AI</li>
        <li>Implemented using Python, and the GUI uses Tkinter</li>
      </ul>
    ),
    skills: ["Python"],
    status: "Completed",
    github: "https://github.com/anthonythanpoovong/Tic-Tac-Toe",
  },
  {
    image: analysis,
    title: "Helicopter Prison Break Analysis",
    description: (
      <ul>
        <li>Performed Data Analysis to analyze helicopter prison breaks</li>
        <li>Used Python and Jupyter Notebook</li>
        <li>Created infographics and charts for data visualization</li>
      </ul>
    ),
    skills: [
      "Python",
      "Jupyter",
    ],
    status: "Completed",
    github:
      "https://github.com/anthonythanpoovong/Helicopter-Prison-Break-Analysis",
  },
  {
    image: doorlock,
    title: "Key Pad Door Lock",
    description: (
      <ul>
        <li>Created a keypad-based door lock system</li>
        <li>Alarm will sound when an incorrect password occurs</li>
        <li>Used C++ and an Arduino Kit</li>
        <li>Components: Arduino Uno, LCD, 4x4 Keypad, Solenoid Lock</li>
      </ul>
    ),
    skills: [
      "C++",
      "Arduino",
    ],
    status: "Completed",
    github: "https://github.com/anthonythanpoovong/Keypad-Door-Lock",
  },
];

export default projects;
