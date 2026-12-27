import PageLayout from "./components/page-layout";
import SectionBlock from "./components/ui/section-block";
import OmMeg from "./components/sections/om-meg";
import ForTiden from "./components/sections/for-tiden";
import Ferdigheter from "./components/sections/ferdigheter";
import Utdanning from "./components/sections/utdanning";
import Verv from "./components/sections/verv";
import Egenskaper from "./components/sections/egenskaper";
import DenneNettsiden from "./components/sections/denne-nettsiden";

export default function Home() {
  return (
    <PageLayout>
      <SectionBlock tone="cream" className="pb-10 md:pb-12">
        <h1 className="font-display text-5xl md:text-6xl font-semibold tracking-tight leading-tight text-ink dark:text-ink-dark">
          Hei, jeg er<br />Abdishakur Abdi
        </h1>
        <p className="mt-5 text-lg md:text-xl text-ink/90 dark:text-ink-dark/90 leading-relaxed">
          Masterstudent i programvareutvikling ved Universitetet i Bergen
        </p>
      </SectionBlock>
      <OmMeg />
      <ForTiden />
      <Ferdigheter />
      <Utdanning />
      <Verv />
      <Egenskaper />
      <DenneNettsiden />
    </PageLayout>
  );
}
