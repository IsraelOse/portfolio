import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Icon, type IconName } from '@/components/Icon';
import { PageHero } from '@/components/PageHero';
import { site } from '@/content/site';

export const metadata: Metadata = { title: 'Contact', description: 'How to reach Israel Obokohwo about data analytics work.', alternates: { canonical: '/contact/' } };

export default function Contact() {
  const links: { icon: IconName; title: string; text: string; href: string }[] = [
    ...(site.email ? [{ icon: 'mail' as const, title: 'Email', text: site.email, href: `mailto:${site.email}` }] : []),
    ...(site.linkedin ? [{ icon: 'linkedin' as const, title: 'LinkedIn', text: 'Connect professionally', href: site.linkedin }] : []),
    { icon: 'github', title: 'GitHub', text: 'Read the code', href: site.github },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Get in <span className="hl-plain">touch.</span></>}
        text="If you are hiring, have a dataset that needs sorting out, or want to ask about a project, I would like to hear from you." />
      <div className="contact">
        <div>
          <ul className="contact-links">
            {links.map((l) => {
              const external = l.href.startsWith('http');
              return (
                <li key={l.title}>
                  <a className="card" href={l.href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
                    <span className="tile tile-accent"><Icon name={l.icon} size={20} /></span>
                    <span><strong>{l.title}</strong><span>{l.text}</span></span>
                    <Icon name="out" size={16} />{external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="contact-place"><Icon name="pin" size={16} /> {site.location}</p>
        </div>
        {site.email && <ContactForm email={site.email} />}
      </div>
    </>
  );
}
