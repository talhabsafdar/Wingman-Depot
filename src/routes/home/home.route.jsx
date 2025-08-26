import HeroHighlight from '../../components/hero-highlight/hero-highlight.component';
import RegionSection from "../../components/region-section/region-section.component"
import HeroDescription from '../../components/hero-description/hero-description.component';
import Banners from '../../components/banners/banners.component';
import ProductInfo from '../../components/product-info/product-info.component';
function Home() {
  return <div className=''>
    <HeroHighlight />
    <HeroDescription />
    <Banners />
    <RegionSection />
    <ProductInfo/>
  </div>
}

export default Home
