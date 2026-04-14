import { Hero } from '../components/home/Hero';
import { SignatureDishes } from '../components/home/SignatureDishes';
import { About } from '../components/home/About';
import { WhyUs } from '../components/home/WhyUs';
import { MenuPreview } from '../components/home/MenuPreview';
import { Testimonials } from '../components/home/Testimonials';
import { Reservation } from '../components/home/Reservation';
import { Location } from '../components/home/Location';
import { useDataLoader } from '../hooks/useDataLoader';

export default function HomePage() {
  const { dishes, reviewsData, featuresData, hoursData, loading } = useDataLoader();

  return (
    <>
      <Hero />
      <SignatureDishes dishes={dishes} loading={loading} />
      <About />
      <WhyUs features={featuresData} loading={loading} />
      <div id="menu" className="scroll-mt-20">
        <MenuPreview dishes={dishes} loading={loading} />
      </div>
      <Testimonials reviews={reviewsData} loading={loading} />
      <Reservation />
      <Location hours={hoursData} loading={loading} />
    </>
  );
}