import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

const Experience = () => {
  return (
    <section className="py-20 w-full" id="experiences" aria-labelledby="experience-heading">
      <h2 className="heading" id="experience-heading">
        My <span className="text-purple">work experience</span>
      </h2>
      <div className="w-full mt-12 grid grid-cols-1 gap-8">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            as="article"
            containerClassName="md:col-span-1"
            duration={15000}
            borderRadius="1.75rem"
            style={{ background: "rgb(4,7,29)", borderRadius: "1.75rem" }}
            className="text-white border-slate-800"
          >
            <div className="w-full flex flex-col md:flex-row items-start p-6 lg:p-10 gap-6">
              <img src={card.thumbnail} alt="" className="w-16 lg:w-24 shrink-0" />
              <div className="min-w-0 text-start">
                <p className="text-purple text-base font-semibold">{card.company}</p>
                <h3 className="text-xl md:text-2xl font-bold mt-1">{card.title}</h3>
                <p className="text-white-100 text-sm mt-2">{card.period}</p>
                {card.progression && (
                  <p className="text-white-100 text-base mt-3">{card.progression}</p>
                )}
                <ul className="list-disc pl-5 mt-5 space-y-3 text-white-100 text-base leading-relaxed">
                  {card.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;
