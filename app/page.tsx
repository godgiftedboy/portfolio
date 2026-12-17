import Hero from '../components/Hero'
import {FloatingNav} from '../components/ui/FloatingNav'
import Grid from "@/components/Grid";
import RecentProjects from "@/components/RecentProjects";
import {navItems} from '@/data'
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

export const runtime = "edge";

export default function Home() {
  return (
    <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <main id="main-content" tabIndex={-1} className="relative bg-black-100 text-white flex justify-center items-center flex-col mx-auto px-4 sm:px-8 lg:px-10">
      <div className="max-w-7xl w-full min-w-0">
        <FloatingNav navItems={navItems}></FloatingNav>
        <Hero/>
        <Grid/>
        <Experience/>
        <RecentProjects/>
        <Footer/>
      </div>
    </main>
    </>
  );
}
