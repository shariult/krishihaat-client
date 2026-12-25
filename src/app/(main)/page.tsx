import Hero from "./_components/Hero";
import SectionOpenBatches from "./_components/SectionOpenBatches";
import SectionHow from "./_components/SectionHow";
import SectionCrops from "./_components/SectionCrops";
import SectionWhy from "./_components/SectionWhy";
import SectionCta from "./_components/SectionCta";

function Homepage() {
  return (
    <>
      <Hero />
      <SectionOpenBatches />
      <SectionHow elClassName="bg-base-200" />
      <SectionCrops />
      <SectionWhy elClassName="bg-base-200" />
      <SectionCta />
    </>
  );
}

export default Homepage;
