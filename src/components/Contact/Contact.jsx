import { useState } from "react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

const EMAIL = "mertsaykal0606@gmail.com";

const channels = [
  {
    key: "email",
    icon: <IoMdMail />,
    label: "Email",
    handle: EMAIL,
    href: `mailto:${EMAIL}?subject=Project%20inquiry`,
    external: false,
  },
  {
    key: "linkedin",
    icon: <FaLinkedinIn />,
    label: "LinkedIn",
    handle: "in/mert-saykal",
    href: "https://www.linkedin.com/in/mert-saykal/",
    external: true,
  },
  {
    key: "github",
    icon: <FaGithub />,
    label: "GitHub",
    handle: "riavenn",
    href: "https://github.com/riavenn",
    external: true,
  },
];

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Pano erişimi yoksa sessizce geç (link zaten e-postayı açıyor)
    }
  };

  return (
    <div className="flex min-h-full items-center justify-center p-3 md:p-6 lg:px-10">
      <div className="flex w-full max-w-3xl flex-col items-center gap-3 rounded-xl border border-[var(--card-border)] bg-[var(--card-background-color)] p-4 text-center shadow-[0_10px_20px_-6px_rgba(var(--primary-rgb),0.18)] md:gap-6 md:p-10">
        <span className="text-xs tracking-[2px] text-[var(--primary-color)] uppercase md:text-sm">
          Contact
        </span>

        <h2 className="text-lg tracking-[1px] text-white md:text-2xl">
          Have a project in mind?
        </h2>

        <p className="max-w-xl text-sm text-gray-400 md:text-lg">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your visions. Feel free to reach out
          through any of the channels below!
        </p>

        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-white/5 px-2.5 py-1 text-xs text-gray-300 md:px-3 md:text-sm">
          <span
            aria-hidden="true"
            className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 motion-reduce:animate-none"></span>
          Available for new projects
        </span>

        <ul className="flex w-full max-w-md flex-col gap-3">
          {channels.map((channel) => (
            <li key={channel.key}>
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noreferrer" : undefined}
                title={channel.label}
                className="group flex items-center gap-4 rounded-xl border border-[var(--card-border)] bg-white/5 px-3 py-2.5 text-left transition-colors duration-300 hover:border-cyan-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 md:px-4 md:py-3">
                <span
                  aria-hidden="true"
                  className="text-xl text-[var(--primary-color)]">
                  {channel.icon}
                </span>
                <span className="flex min-w-0 flex-col break-words">
                  <span className="text-xs tracking-[1px] text-gray-500 md:text-sm">
                    {channel.label}
                  </span>
                  <span className="text-sm text-white transition-colors group-hover:text-cyan-400 md:text-base">
                    {channel.handle}
                  </span>
                </span>
                <span aria-hidden="true" className="ml-auto text-gray-500 transition-colors group-hover:text-cyan-400">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full border border-[var(--card-border)] bg-white/5 px-4 py-1.5 text-xs tracking-[1px] text-gray-300 transition-colors duration-300 hover:border-cyan-400/40 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 md:px-5 md:py-2 md:text-sm">
          <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
        </button>
      </div>
    </div>
  );
}

export default Contact;
