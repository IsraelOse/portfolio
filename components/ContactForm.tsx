'use client';
import { useState } from 'react';
import { Icon } from './Icon';

const topics = ['Job opportunity', 'A project', 'Collaboration', 'Something else'];

/** The site has no server, so this opens the visitor's own email app with the message filled in. */
export function ContactForm({ email }: { email: string }) {
  const [topic, setTopic] = useState(topics[0]);
  const [opened, setOpened] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `${data.get('message')}\n\n${data.get('name')}`;
    location.href = `mailto:${email}?subject=${encodeURIComponent(`${topic}: message from iooanalytics.com`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  return (
    <form className="contact-form" onSubmit={submit}>
      <fieldset>
        <legend>What&rsquo;s this about?</legend>
        <div className="topics">
          {topics.map((t) => <label key={t}><input type="radio" name="topic" value={t} checked={t === topic} onChange={() => setTopic(t)} /><span>{t}</span></label>)}
        </div>
      </fieldset>
      <label className="field">Full name<input name="name" autoComplete="name" placeholder="Jane Doe" required /></label>
      <label className="field">Message<textarea name="message" rows={6} placeholder="Tell me a little about what you have in mind" required /></label>
      <button className="btn btn-primary" type="submit">Write the email <Icon name="right" size={16} /></button>
      <p className="form-note" role="status">{opened ? `Your email app should now be open. If it isn't, write to ${email}.` : 'This opens your email app with the message ready to send.'}</p>
    </form>
  );
}
