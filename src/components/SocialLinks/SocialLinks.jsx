import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

const socialLinks = [
  {
    icon: <FaLinkedinIn />,
    url: "https://www.linkedin.com/in/mert-saykal/",
    label: "LinkedIn",
    external: true,
  },
  {
    icon: <FaGithub />,
    url: "https://github.com/riavenn",
    label: "GitHub",
    external: true,
  },
  {
    icon: <IoMdMail />,
    url: "mailto:mertsaykal0606@gmail.com",
    label: "Email",
    external: false,
  },
];

function SocialLinks() {
  return (
    <div className="flex items-center gap-0">
      {socialLinks.map((link, index) => (
        <a
          href={link.url}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noreferrer" : undefined}
          key={index}
          aria-label={link.label}
          title={link.label}
          className="inline-flex h-12 w-12 items-center justify-center md:h-13 md:w-13 text-3xl md:text-4xl text-white hover:text-cyan-400 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400">
          <span aria-hidden="true">{link.icon}</span>
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
