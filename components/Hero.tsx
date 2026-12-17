import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./ui/MagicButton";

const Hero = () => (
  <header className="relative isolate overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-44">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Spotlight className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen" fill="white" />
      <Spotlight className="top-10 left-full h-[80vh] w-[50vw]" fill="purple" />
      <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="blue" />
      <div className="absolute inset-0 bg-grid-white/[0.03] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
    </div>
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
      <p className="text-sm uppercase tracking-widest text-blue-100">Flutter Developer · Mid-Level Engineer</p>
      <TextGenerateEffect words="Building Mobile Apps for Finance and Everyday Life" className="text-4xl sm:text-5xl lg:text-6xl" />
      <p className="max-w-2xl text-base leading-relaxed text-white-100 sm:text-xl">
        Hi! I&apos;m Raj Prajapati, a Flutter developer based in Bhaktapur, Nepal.
      </p>
      <MagicButton title="My Works" icon={null} position="right" href="#projects" />
    </div>
  </header>
);

export default Hero;
