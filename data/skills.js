import { FaJava } from "react-icons/fa";
import { FaDatabase } from "react-icons/fa6";
import { SiCplusplus, SiCss, SiHtml5, SiJavascript } from "react-icons/si";

// Each skill needs a unique id so it can be used as the React key in map().
// `color` is a Tailwind text color class for the icon.
export const skills = [
  {
    id: "java",
    name: "Java",
    icon: FaJava,
    color: "text-red-500",
    description: "Object-oriented programming and building console and desktop applications.",
  },
  {
    id: "cpp",
    name: "C++",
    icon: SiCplusplus,
    color: "text-blue-500",
    description: "Core programming concepts, data structures, and problem solving.",
  },
  {
    id: "sql",
    name: "SQL",
    icon: FaDatabase,
    color: "text-sky-400",
    description: "Designing tables, writing queries, and working with relational data.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: SiJavascript,
    color: "text-yellow-400",
    description: "Building interactive websites and apps with React and Tailwind CSS.",
  },
  {
    id: "css",
    name: "CSS",
    icon: SiCss,
    color: "text-blue-500",
    description: "Designing user interfaces using CSS and developing creativity skills in designing.",
  },
  {
    id: "html",
    name: "HTML",
    icon: SiHtml5,
    color: "text-orange-500",
    description: "Developing the structure of a website, and developing skills in layout and structure.",
  },
];
