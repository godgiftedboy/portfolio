import { socialMedia } from "@/data";
import MagicButton from "./ui/MagicButton";

const Footer = () => (
  <footer className="w-full pt-16 pb-10 sm:pt-20" id="contact" aria-labelledby="contact-heading">
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="heading max-w-3xl" id="contact-heading">
        Ready to take <span className="text-purple">your</span> digital presence to the next level?
      </h2>
      <p className="text-white-200 text-base leading-relaxed">
        Worry Less Smile More! Live With No Regrets! Learn and Grow!
      </p>
      <MagicButton title="Let's get in touch" icon={null} position="right" href="mailto:rajprajapati12321@gmail.com" />
    </div>
    <div className="flex mt-12 flex-col gap-6 items-center justify-between md:flex-row">
      <p className="text-sm text-white-100 text-center">Copyright © {new Date().getFullYear()} Raj Prajapati</p>
      <div className="flex items-center gap-4">
        {socialMedia.map((info) => (
          <a href={info.link} key={info.id} aria-label={info.name} target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-black-200 hover:border-purple">
            <img src={info.img} alt="" width={20} height={20} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
