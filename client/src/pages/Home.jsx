import Benefits from "../components/Benefites/Benefites";
import Hero from "../components/Hero/Hero";
import PopularClasses from "../components/PopularClasses/PopularClasses";
import PosterBanner from "../components/PosterBanner/PosterBanner";
import Pricing from "../components/Pricing/Pricing";
import Reviews from "../components/Reviews/Reviews";
import Status from "../components/Status/Status";
import TrainersSlider from "../components/Tranier/TrainersSlider";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";

const Home = () => {
  return (
    <div>
      <Hero/>
      
      <WhyChooseUs/>
      <PopularClasses/>
      <Status/>
      <PosterBanner/>
      <TrainersSlider/>
      <Benefits/>
      <Pricing/>
      <Reviews/>
      
    </div>
  );
};

export default Home;
