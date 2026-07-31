// ============================================================
// App.jsx — Root component: assembles all sections
// ============================================================
import Navbar        from './components/layout/Navbar';
import Footer        from './components/layout/Footer';
import Hero          from './components/sections/Hero';
import About         from './components/sections/About';
import EventHighlights from './components/sections/EventHighlights';
import Speakers      from './components/sections/Speakers';
import Schedule      from './components/sections/Schedule';
import Sponsors      from './components/sections/Sponsors';
import Register      from './components/sections/Register';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <EventHighlights />
        <Speakers />
        <Schedule />
        <Sponsors />
        <Register />
      </main>
      <Footer />
    </>
  );
}

export default App;
