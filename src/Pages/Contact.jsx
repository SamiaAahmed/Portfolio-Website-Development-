import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import useSiteSettings from '../lib/useSiteSettings';
import usePageTitle from '../lib/usePageTitle';
import PageShell from '../Components/Comman/PageShell';
import CtaBand from '../Components/Comman/CtaBand';
import Reveal from '../Components/Comman/Reveal';
import './Contact.css';

const INTERESTS = ['UX/UI design', 'Development', 'Game', 'Something else'];
const EMPTY = { name: '', email: '', interest: INTERESTS[0], message: '' };

const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

export default function Contact() {
  usePageTitle('Contact · Samia');
  const { email, linkedin_url, behance_url } = useSiteSettings();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle');

  const links = [
    { label: 'Email', text: email, href: email && `mailto:${email}` },
    { label: 'LinkedIn', text: linkedin_url && shortUrl(linkedin_url), href: linkedin_url },
    { label: 'Behance', text: behance_url && shortUrl(behance_url), href: behance_url },
  ].filter((l) => l.href);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.interest,
      message: form.message.trim(),
    });
    if (error) {
      console.warn('Contact form error:', error.message);
      setStatus('error');
      return;
    }
    setForm(EMPTY);
    setStatus('sent');
  };

  return (
    <PageShell
      label="Contact"
      title="Let’s make something *great* together."
      intro="Have a project, an internship or just an idea? Send me a message and I’ll get back to you soon."
    >
      <section className="ct_panel shell_blue">
        <div className="ct_grid">
          <Reveal className="ct_side">
            <h2 className="ct_side_title">Find me online</h2>
            {links.length > 0 && (
              <ul className="ct_links">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      className="ct_link"
                      href={l.href}
                      target={l.label === 'Email' ? undefined : '_blank'}
                      rel="noopener noreferrer"
                    >
                      <small>{l.label}</small>
                      <b>{l.text}</b>
                      <span className="ct_arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="ct_hint">Prefer to write here? Fill in the form and I’ll get back to you soon.</p>
          </Reveal>

          <Reveal className="ct_cardwrap" delay={120}>
            <div className="ct_card">
              <span className="ct_hi" aria-hidden="true">
                Hi!
              </span>
              <h2 className="ct_card_title">Send me a message</h2>

              <form className="ct_form" onSubmit={submit}>
                <div className="ct_row">
                  <div className="ct_field">
                    <label className="ct_label" htmlFor="ct-name">
                      Your name
                    </label>
                    <input
                      id="ct-name"
                      className="ct_input"
                      type="text"
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Name"
                      autoComplete="name"
                      maxLength={120}
                      required
                    />
                  </div>

                  <div className="ct_field">
                    <label className="ct_label" htmlFor="ct-email">
                      Your email
                    </label>
                    <input
                      id="ct-email"
                      className="ct_input"
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      placeholder="Email"
                      autoComplete="email"
                      maxLength={160}
                      required
                    />
                  </div>
                </div>

                <fieldset className="ct_field">
                  <legend className="ct_label">I’m interested in</legend>
                  <div className="ct_chips">
                    {INTERESTS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={`ct_chip${form.interest === item ? ' ct_chip--on' : ''}`}
                        aria-pressed={form.interest === item}
                        onClick={() => setForm((f) => ({ ...f, interest: item }))}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="ct_field">
                  <label className="ct_label" htmlFor="ct-message">
                    Your message
                  </label>
                  <textarea
                    id="ct-message"
                    className="ct_input"
                    value={form.message}
                    onChange={set('message')}
                    placeholder="Tell me about your idea"
                    maxLength={2000}
                    required
                  />
                </div>

                <button type="submit" className="ct_submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message →'}
                </button>

                <div aria-live="polite">
                  {status === 'sent' && <p className="ct_note">Thank you! Your message is on its way to me.</p>}
                  {status === 'error' && (
                    <p className="ct_note ct_note--error">Something went wrong. Please try again in a moment.</p>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Not sure yet?" accent="See my work first." to="/projects" label="View my work →" />
    </PageShell>
  );
}