import { site } from '@/content/site';
import { Clock } from './Clock';
import { ExternalLink } from './ExternalLink';

export function Footer() {
  return (
    <footer className="footer">
      <Clock />
      <p>&copy; {new Date().getFullYear()} {site.name}</p>
      <ul>
        <li><ExternalLink href={site.github}>GitHub</ExternalLink></li>
        {site.linkedin && <li><ExternalLink href={site.linkedin}>LinkedIn</ExternalLink></li>}
        {site.email && <li><a href={`mailto:${site.email}`}>Email</a></li>}
      </ul>
    </footer>
  );
}
