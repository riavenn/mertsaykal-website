import {
  FaHtml5,
  FaCss3,
  FaBootstrap,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiTypescript } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import styles from "./Skills.module.css";

const skills = [
  // Languages
  { skill: "HTML", icon: <FaHtml5 />, color: "#e34f26" },
  { skill: "CSS", icon: <FaCss3 />, color: "#1572b6" },
  { skill: "JavaScript", icon: <IoLogoJavascript />, color: "#f7df1e" },
  { skill: "TypeScript", icon: <SiTypescript />, color: "#3178c6" },
  // Framework / styling
  { skill: "React", icon: <FaReact />, color: "#61dafb" },
  { skill: "Tailwind CSS", icon: <RiTailwindCssFill />, color: "#06b6d4" },
  { skill: "Bootstrap", icon: <FaBootstrap />, color: "#7952b3" },
  // Tools
  { skill: "Git", icon: <FaGitAlt />, color: "#f05032" },
  { skill: "GitHub", icon: <FaGithub />, color: "#e0e6ed" },
];

const LAST_SKILL_INDEX = skills.length - 1;

function Skills() {
  return (
    <div className="flex min-h-full flex-col justify-center p-4 md:p-6 lg:px-10">
      <ul className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:gap-8">
        {skills.map((skill, index) => (
          <li
            key={skill.skill}
            className={`${styles.animatedBorderCard} ${
              index === LAST_SKILL_INDEX ? styles.centerOrphan : ""
            }`}>
            <div className="flex flex-col items-center gap-2 p-3 md:gap-3 md:p-5">
              <span
                aria-hidden="true"
                className="text-3xl leading-none md:text-4xl"
                style={{ color: skill.color }}>
                {skill.icon}
              </span>
              <span className="text-center text-base text-white md:text-lg lg:text-xl">
                {skill.skill}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;
