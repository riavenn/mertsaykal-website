import { FaGraduationCap, FaBriefcase } from "react-icons/fa";
import styles from "./TimeLine.module.css";

const timelineItems = [
  {
    type: "Education",
    icon: <FaGraduationCap />,
    title: "Akdeniz University",
    subtitle: "Management Information Systems",
    period: "September 2020 - June 2025",
    note: "GPA: 3.45",
    description:
      "Graduated with a strong academic foundation in Management Information Systems. Alongside my studies, I spent 3.5 years as a key member and Department Coordinator of the Computer Club, developing core competencies in leadership, team collaboration, and organizational planning. During this period, I actively specialized in front-end web development through practical projects.",
  },
  {
    type: "Experience",
    icon: <FaBriefcase />,
    title: "Teknodev",
    subtitle: "Front-End Developer Intern",
    period: "Feb 2025 - May 2025",
    description:
      "Worked on the development of an innovative, AI-driven website generator during my front-end engineering internship. Designed and implemented scalable, responsive components focused on seamless user experience. Collaborated through regular code reviews and testing phases, strengthening best practices in web architecture and code reliability.",
  },
  {
    type: "Experience",
    icon: <FaBriefcase />,
    title: "Freelancer",
    subtitle: "Front-End Developer",
    period: "June 2025 - Present",
    current: true,
    description:
      "Dedicated my post-internship period to independent web development projects, refining my skills in modern front-end technologies and UI/UX best practices. Embraced emerging AI tools to optimize software architecture and streamline building processes, consistently delivering scalable and responsive solutions.",
  },
];

function TimeLine() {
  return (
    <div className="flex min-h-full flex-col justify-center p-4 md:p-6 lg:px-10">
      <ol className={`${styles.timeline} mx-auto w-full max-w-6xl`}>
        {timelineItems.map((item) => (
          <li key={item.title} className={styles.item}>
            <article
              className={`${styles.card} ${
                item.type === "Education"
                  ? styles.cardEducation
                  : styles.cardExperience
              }`}>
              <div className="md:grid md:grid-cols-[1fr_1.1fr] md:items-start md:gap-6">
                <div className="flex flex-col">
                  <div className="mb-1 flex items-center gap-2 text-sm tracking-[1px]">
                    <span
                      aria-hidden="true"
                      className="text-[var(--primary-color)]">
                      {item.icon}
                    </span>
                    <span className="text-[var(--primary-color)]">
                      {item.type}
                    </span>
                  </div>
                  <div className="text-base tracking-[2px] text-white md:text-lg">
                    {item.title}
                  </div>
                  <div className="text-sm text-gray-300">{item.subtitle}</div>
                  <div
                    className={`text-sm ${
                      item.current
                        ? "font-medium not-italic text-cyan-400"
                        : "italic text-gray-400"
                    }`}>
                    {item.period}
                    {item.current && (
                      <span className="ml-2 inline-block h-2 w-2 animate-pulse rounded-full bg-cyan-400 align-middle motion-reduce:animate-none" />
                    )}
                  </div>
                  {item.note && (
                    <div className="text-sm text-[var(--primary-color)]">
                      {item.note}
                    </div>
                  )}
                </div>

                <p className="mt-3 border-t border-white/10 pt-3 text-base leading-relaxed text-gray-400 md:mt-0 md:border-t-0 md:border-l md:pl-6">
                  {item.description}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default TimeLine;
