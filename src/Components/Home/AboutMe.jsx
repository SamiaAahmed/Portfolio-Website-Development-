import Button from '../Comman/Button';
import DesignCodeCard from '../Comman/DesignCodeCard';
import './AboutMe.css';

// What the card shows in code form. Change the values and the code on the card changes too.
const ABOUT_CODE = {
  role: 'UX/UI designer',
  builds: ['React', 'Supabase'],
  inspiredBy: 'Egyptian heritage',
  ready: true,
};

// "About me" section: the Design / Code card and the intro text.
export default function AboutMe() {
  return (
    <section className="about">
      <div className="about_inner">
        <DesignCodeCard greeting="Hello, I’m Samia" name="Samia" data={ABOUT_CODE} />

        <div className="about_text">
          <p className="about_label">About me</p>
          <h2 className="about_title">A designer who also codes</h2>
          <p className="about_copy">
            I’m a final-year UX/UI design student who loves the space where design meets code. I don’t just sketch
            ideas, I build them in React and watch them come alive. Egyptian history and cultural heritage inspire
            my stories.
          </p>
          <Button to="/about" variant="blue">
            More about me →
          </Button>
        </div>
      </div>
    </section>
  );
}