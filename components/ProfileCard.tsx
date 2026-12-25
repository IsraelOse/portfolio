import { site } from '@/content/site';
import { ExternalLink } from './ExternalLink';

export function ProfileCard() {
  return (
    <section className="card profile" aria-label="Profile">
      {site.photo ? (
        <img className="avatar" src={site.photo} alt={`Portrait of ${site.name}`} width={88} height={88} />
      ) : (
        <div className="avatar avatar-mono" aria-hidden="true">{site.shortName}</div>
      )}
      <div className="profile-text">
        <p className="profile-name">{site.name}</p>
        <p className="pill">{site.role}</p>
      </div>
      <details className="contacts">
        <summary><span className="when-closed">Show contacts</span><span className="when-open">Hide contacts</span></summary>
        <dl>
          {site.email && (<div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>)}
          <div><dt>Location</dt><dd>{site.location}</dd></div>
          <div><dt>GitHub</dt><dd><ExternalLink href={site.github}>IsraelOse</ExternalLink></dd></div>
          {site.linkedin && (<div><dt>LinkedIn</dt><dd><ExternalLink href={site.linkedin}>View profile</ExternalLink></dd></div>)}
        </dl>
      </details>
    </section>
  );
}
