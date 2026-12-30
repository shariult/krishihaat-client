import Hero from "./_components/Hero";
import SectionOpenBatches from "./_components/SectionOpenBatches";
import SectionHow from "./_components/SectionHow";
import SectionCrops from "./_components/SectionCrops";
import SectionWhy from "./_components/SectionWhy";
import SectionCta from "./_components/SectionCta";
import { listBatchesAction } from "@/lib/batchActions";

/* batches and crops change often, so render on every request */
export const dynamic = "force-dynamic";

async function Homepage() {
  // the 6 latest open batches that still have kg left
  const res = await listBatchesAction({ limit: "6", inStock: "true" });
  const batches = res.isSuccess ? res.data.batches : [];

  return (
    <>
      <Hero featured={batches[0]} />
      <SectionOpenBatches batches={batches} />
      <SectionHow elClassName="bg-base-200" />
      <SectionCrops />
      <SectionWhy elClassName="bg-base-200" />
      <SectionCta />
    </>
  );
}

export default Homepage;
