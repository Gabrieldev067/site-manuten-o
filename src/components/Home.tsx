import Header from './Header';
import Hero from './Hero';
import Services from './Services';
import BookingForm from './BookingForm';
import Differentials from './Differentials';
import Contact from './Contact';
import Footer from './Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <BookingForm />
        <Differentials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
