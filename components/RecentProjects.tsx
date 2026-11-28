import Image from "next/image";
import { projects } from "@/data";

const RecentProjects = () => {
  return (
    <section className="py-20" id="projects" aria-labelledby="projects-heading">
      <h2 className="heading" id="projects-heading">
        Selected <span className="text-purple">projects</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {projects.map((item) => (
          <article
            key={item.id}
            className={`min-w-0 rounded-3xl border bg-[#04071d] p-6 lg:p-8 flex flex-col ${item.id === 1 ? "border-purple/60" : "border-white/10"}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-purple text-sm font-semibold">{item.category}</p>
              {item.status && (
                <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-sm font-medium text-amber-200">{item.status}</span>
              )}
            </div>
            <h3 className="font-bold text-2xl mt-3">{item.title}</h3>
            {item.img && (
              <div className="relative w-full h-80 rounded-xl bg-[#13162d] mt-5 overflow-hidden">
                <Image
                  src={item.img}
                  alt={`${item.title} mobile app preview`}
                  fill
                  sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 90vw"
                  className="object-contain"
                />
              </div>
            )}
            <p className="text-white-100 text-base leading-relaxed mt-4">{item.des}</p>
            <ul aria-label="Technologies" className="flex flex-wrap gap-2 mt-6">
              {item.technologies.map((technology) => (
                <li key={technology} className="rounded-full border border-white/10 bg-[#13162d] px-3 py-1 text-sm text-white-100">{technology}</li>
              ))}
            </ul>
            {item.availability && (
              <p className="mt-6 text-sm font-medium text-white-100">{item.availability}</p>
            )}
            {item.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {item.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-purple underline underline-offset-4 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple">
                    {link.label}<span className="sr-only">: {item.title} (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
