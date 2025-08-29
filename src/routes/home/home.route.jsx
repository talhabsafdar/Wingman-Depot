import HeroHighlight from '../../components/hero-highlight/hero-highlight.component';
import RegionSection from "../../components/region-section/region-section.component"
import HeroDescription from '../../components/hero-description/hero-description.component';
import Banners from '../../components/banners/banners.component';

import ProductSection from '../../components/product-section/product-section.component';


import ProductInfo from '../../components/product-info/product-info.component';


import BegInfo  from '../../components/beg-info/beg-info.component';

import Reviews from "../../components/reviews/reviews.component";
import Testimonials from '../../components/testimonials/testimonials.component';
import Feature from '../../components/features/features.component';




function Home() {
  return <div className=''>
    <HeroHighlight />
    <HeroDescription />
    {/* <Banners /> */}
    <RegionSection />
    <ProductSection />
    <BegInfo />
    {/* <ProductInfo/>
    <Reviews /> */}
    <Testimonials />
    <Feature />
  </div>
}

export default Home;
