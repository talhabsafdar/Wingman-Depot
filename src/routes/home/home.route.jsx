import HeroHighlight from '../../components/hero-highlight/hero-highlight.component';
import RegionSection from "../../components/region-section/region-section.component"
import HeroDescription from '../../components/hero-description/hero-description.component';
import Banners from '../../components/banners/banners.component';
import BegInfo  from '../../components/beg-info/beg-info.component';
function Home() {
  return <div className=''>
    <HeroHighlight />
    <HeroDescription />
    <Banners />
    <RegionSection />
    <BegInfo />
  </div>
}

export default Home
