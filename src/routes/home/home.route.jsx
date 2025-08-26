import HeroHighlight from '../../components/hero-highlight/hero-highlight.component';
import RegionSection from "../../components/region-section/region-section.component"
import HeroDescription from '../../components/hero-description/hero-description.component';
import Banners from '../../components/banners/banners.component';
import Reviews from "../../components/reviews/reviews.component";

function Home() {
  return <div className=''>
    <HeroHighlight />
    <HeroDescription />
    <Banners />
    <RegionSection />
    <Reviews />
  </div>
}

export default Home;
