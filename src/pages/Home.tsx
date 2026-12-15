// import HeroSection from "./HomeSections/HeroSection";
// import ImpactThreeCards from "./HomeSections/Impact";
// import CollaborateWithUs from "./HomeSections/CollaborateWithUs";
import NewsPostsCarousel from "../components/newsPostCarousel";
// import NominateAnEarthAngel from "./HomeSections/Nominateanearthangel";
// import RapuHighlights from "./RapuHighlights";
// import HerSpaceHighlights from "./HerSpaceHighlights";
// import Bhmvolunteer from "./HomeSections/Bhmvolunteer ";
import BHM from "./HomeSections/BHM";
// import FuugaHighlights from "../components/Posts/FuugaHighlight";

export default function Home() {
  return (
    <div>
      <BHM />
      {/* <HeroSection /> */}
      {/* <NominateAnEarthAngel /> */}
      {/* <Bhmvolunteer /> */}
      {/* <FuugaHighlights /> */}
      <NewsPostsCarousel />
      {/* <RapuHighlights /> */}
      {/* <HerSpaceHighlights /> */}
      {/* <CollaborateWithUs /> */}
      {/* <ImpactThreeCards /> */}
    </div>
  );
}
