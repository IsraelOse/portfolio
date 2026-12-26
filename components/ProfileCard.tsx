'use client';
import { useState } from 'react';
import { site } from '@/content/site';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';

/** A sidebar on wide screens. On narrow ones it folds up, and the button opens the contact details. */
export function ProfileCard() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const roles = site.role.split(' | ');
  const [mailbox, domain] = site.email?.split('@') ?? [];
  const copy = async () => {
    await navigator.clipboard.writeText(site.email!);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <aside className={`card profile ${open ? 'is-open' : ''}`} aria-label="Profile">
      <div className="profile-head">
        {site.photo ? (
          <img className="avatar" src={site.photo} alt={`Portrait of ${site.name}`} width={300} height={256} />
        ) : (
          <div className="avatar avatar-mono" aria-hidden="true">{site.shortName}</div>
        )}
        <div className="profile-id">
          <p className="profile-name">{site.name}</p>
          <p className="profile-role">{roles.map((r, i) => <span key={r}>{r}{i < roles.length - 1 && ' | '}</span>)}</p>
        </div>
        <button type="button" className="profile-toggle" aria-expanded={open} aria-controls="profile-more" onClick={() => setOpen(!open)}>
          <Icon name="down" /><span className="sr-only">{open ? 'Hide contacts' : 'Show contacts'}</span>
        </button>
      </div>
      <div className="profile-more" id="profile-more">
        <ul className="profile-contacts">
          {site.email && (
            <li>
              <span className="tile"><Icon name="mail" /></span>
              <div><p className="label">Email</p><a href={`mailto:${site.email}`}>{mailbox}@<wbr />{domain}</a></div>
              <button type="button" className="copy" onClick={copy}><Icon name={copied ? 'check' : 'copy'} size={16} /><span className="sr-only">Copy email address</span></button>
              <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
            </li>
          )}
          <li><span className="tile"><Icon name="pin" /></span><div><p className="label">Location</p><p>{site.location}</p></div></li>
        </ul>
        <ul className="socials">
          <li><ExternalLink href={site.github} label="GitHub"><Icon name="github" size={17} /></ExternalLink></li>
          {site.linkedin && <li><ExternalLink href={site.linkedin} label="LinkedIn"><Icon name="linkedin" size={18} /></ExternalLink></li>}
          {site.email && <li><a href={`mailto:${site.email}`}><Icon name="mail" size={17} /><span className="sr-only">Send an email</span></a></li>}
        </ul>
      </div>
    </aside>
  );
}
