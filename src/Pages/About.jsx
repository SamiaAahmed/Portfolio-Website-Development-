import Button from '../Components/Comman/Button';
import PageShell from '../Components/Comman/PageShell';
import CtaBand from '../Components/Comman/CtaBand';
import useSiteSettings from '../lib/useSiteSettings';
import usePageTitle from '../lib/usePageTitle';
import './About.css';

const TOOLKIT = [
  { group: 'Design', items: ['Figma', 'Wireframing', 'Branding', 'User research', 'Graphic design'] },
  { group: 'Development', items: ['React', 'CSS', 'JavaScript', 'Supabase', 'WordPress', 'HTML'] },
];

export default function About() {
  usePageTitle('About · Samia');
  const { cv_url } = useSiteSettings();

  return (
    <PageShell
      label="About"
      title="A designer who also *codes.*"
      intro="I’m a final-year UX/UI design student who loves the space where design meets code. I don’t just sketch ideas in Figma, I build them in React and watch them come alive."
      actions={
        <>
          {cv_url && <Button href={cv_url}>Download CV</Button>}
          <Button to="/projects" variant="blue">
            View my work
          </Button>
        </>
      }
    >
      <section className="ap_panel shell_blue">
        <div className="ap_story">
          <div className="ap_kit">
            <h2 className="ap_kit_title">My toolkit</h2>
            {TOOLKIT.map((t) => (
              <div key={t.group}>
                <p className="ap_kit_group">{t.group}</p>
                <ul className="ap_kit_list">
                  {t.items.map((item) => (
                    <li key={item} className="ap_chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <p className="ap_label">My story</p>
            <h2 className="ap_story_title">Design with heart, built with care.</h2>
            <p className="ap_story_copy">
              I work across UX/UI design and frontend development, so ideas don’t get lost between the mockup and the
              browser. I build real applications for academic and personal projects, always with the user in mind.
            </p>
            <p className="ap_story_copy">
              Egyptian history and cultural heritage inspire the stories I like to tell, and you’ll find a little of
              them in my work.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}