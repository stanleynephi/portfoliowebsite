import { useId } from "react"

type ContactMethod = {
  label: string
  description: string
  href: string
  icon: "linkedin" | "whatsapp" | "email"
  external: boolean
}

function ContactIcon({ icon }: { icon: ContactMethod["icon"] }) {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {icon === "linkedin" && (
        <>
          <path d="M5 9v10M5 5.5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" />
          <circle cx="5" cy="5.5" r="1" />
        </>
      )}
      {icon === "whatsapp" && (
        <>
          <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-4.1a8.5 8.5 0 1 1 15.8-4.4Z" />
          <path d="M9 8.5c.3 2.5 2 4.5 4.5 5.5l1.2-1.2 2 .8c-.2 1.4-1.2 2.2-2.6 2-3.5-.6-6.7-3.6-7.1-7.1-.1-1.1.6-2 1.8-2.1l.8 2Z" />
        </>
      )}
      {icon === "email" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </>
      )}
    </svg>
  )
}

export default function ContactSection() {
  const headingId = useId()
  const methods: ContactMethod[] = [
    {
      label: "LinkedIn",
      description: "Connect with me professionally",
      href: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
      icon: "linkedin",
      external: true,
    },
    {
      label: "WhatsApp",
      description: "Send me a message",
      href: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "",
      icon: "whatsapp",
      external: true,
    },
    {
      label: "Email",
      description: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "Write me an email",
      href: process.env.NEXT_PUBLIC_CONTACT_EMAIL
        ? `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`
        : "",
      icon: "email",
      external: false,
    },
  ]

  return (
    <section
      className="mobile-contact-clearance mx-auto w-[calc(100%-32px)] max-w-[1400px] scroll-mt-30 py-16 sm:w-[calc(100%-48px)] sm:py-24"
      id="contact"
      aria-labelledby={headingId}
    >
      <div className="grid min-w-0 gap-10 rounded-[32px] bg-black p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-14">
        <div className="flex min-w-0 flex-col items-start justify-center">
          <p className="mb-5 font-mono text-[13px] font-bold tracking-[0.12em] text-white/70 uppercase">
            Contact
          </p>
          <h2
            className="m-0 max-w-[12ch] text-balance text-4xl leading-[1.02] font-semibold tracking-[-0.055em] sm:text-5xl lg:text-6xl"
            id={headingId}
          >
            Let&apos;s make something meaningful.
          </h2>
          <p className="mt-6 mb-0 max-w-[40ch] text-base leading-7 text-white/65 sm:text-lg">
            Have a project, a question, or want to talk language learning? I&apos;d
            love to hear from you.
          </p>
        </div>
        <div className="grid min-w-0 content-center gap-3">
          {methods.map((method) => {
            const content = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#4b5563] text-white">
                  <ContactIcon icon={method.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-white">
                    {method.label}
                  </span>
                  <span className="mt-1 block truncate text-sm text-white/60">
                    {method.href
                      ? method.description
                      : `Add ${method.label} details in .env.local`}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-xl text-white/50 transition-transform group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </>
            )

            const className =
              "group flex min-h-[76px] w-full min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-left no-underline transition-colors hover:border-white/20 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d1d5db]"

            return method.href ? (
              <a
                className={className}
                href={method.href}
                key={method.label}
                rel={method.external ? "noreferrer" : undefined}
                target={method.external ? "_blank" : undefined}
              >
                {content}
              </a>
            ) : (
              <div
                aria-disabled="true"
                className={`${className} cursor-not-allowed opacity-65`}
                key={method.label}
              >
                {content}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
