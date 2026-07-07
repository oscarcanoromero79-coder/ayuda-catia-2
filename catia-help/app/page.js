import Header from '../components/Header';
import Hero from '../components/Hero';
import Buscador from '../components/Buscador';
import { getAllTutoriales } from '../lib/tutoriales';

export default function HomePage() {
  const tutoriales = getAllTutoriales();

  return (
    <>
      <Header />
      <Hero />
      <main className="main">
        <Buscador tutoriales={tutoriales} />
      </main>

      <style>{`
        .main {
          max-width: 1040px;
          margin: 0 auto;
          padding: 40px 24px 80px;
        }
      `}</style>
    </>
  );
}
