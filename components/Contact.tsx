import { profile } from "@/data/portfolio";
import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import CopyButton from "./CopyButton";
import { MailIcon, GithubIcon } from "./Icons";

// If the visitor has no mail app, mailto: does nothing.
// For Gmail addresses we open Gmail's compose window instead (works in any browser).
const isGmail = profile.email.toLowerCase().endsWith("@gmail.com");
const emailHref = isGmail
  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
  : `mailto:${profile.email}`;

export default function Contact() {
  const items = [
    {
      label: "Email",
      value: profile.email,
      href: emailHref,
      external: isGmail,
      copy: profile.email,
      Icon: MailIcon,
    },
    {
      label: "GitHub",
      value: profile.socials.github,
      href: profile.socials.github,
      external: true,
      copy: null,
      Icon: GithubIcon,
    },
  ];

  return (
    <section id="contact" className="bg-surface/40 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionTitle title="Contact Me" />

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(({ label, value, href, external, copy, Icon }) => (
            <TiltCard key={label} className="h-full">
              <div className="flex h-full flex-col items-center rounded-2xl border border-line bg-surface/80 p-6 text-center backdrop-blur transition hover:border-brand-2">
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="flex flex-col items-center"
                >
                  <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-brand-2">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-sm text-muted">{label}</span>
                  <span className="mt-1 break-all text-sm font-medium">
                    {value}
                  </span>
                </a>
                {copy && <CopyButton text={copy} />}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}