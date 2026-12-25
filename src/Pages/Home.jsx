import React from "react";
import Banner2 from "../components/banner2/Banner2";
import StatsBar from "../components/StatsBar";
import Featured from "../components/Featured";
import GenreSection from "../components/GenreSection";
import Latest from "../components/Latest";
import TvSeries from "../components/TvSeries";
import WhyCineNest from "../components/WhyCineNest";
import FaqSection from "../components/FaqSection";
import Newsletter from "../components/Newsletter";

const Home = () => {
  return (
    <div className="bg-black text-white">
      <Banner2 />
      <StatsBar />
      <Featured />
      <GenreSection />
      <Latest />
      <TvSeries />
      <WhyCineNest />
      <FaqSection />
      <Newsletter />
    </div>
  );
};

export default Home;
