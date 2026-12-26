import Link from 'next/link';
import { site } from '@/content/site';
import { Clock } from './Clock';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { Wordmark } from './TopBar';

export function Footer() {
  return (
    <footer className="card footer">
      <Wordmark small />
      <Clock />
      <div className="footer-row">
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <ul>
          {site.email && <li><a href={`mailto:${site.email}`}><Icon name="mail" size={17} /><span className="sr-only">Email</span></a></li>}
          <li><ExternalLink href={site.github} label="GitHub"><Icon name="github" size={17} /></ExternalLink></li>
          {site.linkedin && <li><ExternalLink href={site.linkedin} label="LinkedIn"><Icon name="linkedin" size={18} /></ExternalLink></li>}
        </ul>
      </div>
      <Link className="bubble" href="/contact/"><Icon name="mail" size={22} /><span className="sr-only">Contact me</span></Link>
    </footer>
  );
}
