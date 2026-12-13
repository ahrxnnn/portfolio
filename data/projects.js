import { FaJava } from "react-icons/fa";
import { SiCplusplus, SiReact } from "react-icons/si";

// Project list rendered on the Home and Projects pages.
// `category` drives the filter buttons on the Projects page.
// `fileName` is shown in the card's code-window title bar.
export const projects = [
  {
    id: "bmi-calculator",
    title: "BMI Calculator",
    category: "School Project",
    fileName: "bmi_calculator.cpp",
    icon: SiCplusplus,
    iconColor: "text-blue-500",
    description:
      "A BMI calculator I made together with my groupmate in my first year of college using C++.",
    tech: ["C++"],
    github: "https://github.com/ahrxnnn",
    live: null,
  },
  {
    id: "twiix",
    title: "TWIIX",
    category: "Web App",
    fileName: "TwiixApp.java",
    icon: FaJava,
    iconColor: "text-red-500",
    description:
      "An anime streaming website built in Java, with a trending banner, category shortcuts, a 'Releasing Today' row and search for anime, genres and studios.",
    tech: ["Java"],
    github: "https://github.com/ahrxnnn",
    live: null,
  },
  {
    id: "student-directory",
    title: "Student Directory & Task Tracker",
    category: "Web App",
    fileName: "StudentDirectory.jsx",
    icon: SiReact,
    iconColor: "text-cyan-400",
    description: "A student directory and task tracker I made while learning React.",
    tech: ["React", "Tailwind"],
    github: "https://github.com/ahrxnnn",
    live: null,
  },
];
