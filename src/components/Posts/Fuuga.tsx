import { NavLink } from "react-router-dom";
import WithPiiaElo from "../../assets/withPiia_Elo_.jpg";
import Fuuga1 from "../../assets/Fuuga1.jpg";
import Fuuga2 from "../../assets/Fuuga2.jpg";
import Fuuga3 from "../../assets/Fuuga3.jpg";
import Fuuga4 from "../../assets/Fuuga4.jpg";

const FACTS = [
  { icon: "📅", label: "Date", value: "Monday, 30 November 2026" },
  { icon: "🕔", label: "Time", value: "17:00 to 20:00" },
  {
    icon: "📍",
    label: "Venue",
    value: "Musiikkitalo Fuuga, Ateljee hall, Itäinen Rantakatu 24, Turku",
  },
  { icon: "🏛️", label: "Organised by", value: "City of Turku" },
];

const HIGHLIGHTS = [
  {
    icon: "🤝",
    title: "Two traditions, one celebration",
    body: "The citizenship celebration and the multicultural Independence Day celebration came together for the first time, creating one shared evening for the whole community.",
  },
  {
    icon: "🏆",
    title: "Multicultural and Anti-Racist Act of the Year",
    body: "The city presented its yearly award during the evening. This year it went to MLL's Friend for Immigrant Mothers activity (Ystäväksi maahanmuuttajaäidille), recognising everyday work for multiculturalism and equality in Turku.",
  },
  {
    icon: "🗣️",
    title: "New citizens' own stories",
    body: "New citizens shared their personal journeys to Finnish citizenship, a reminder that every path is different and every story deserves to be heard.",
  },
];

const Fuuga = () => {
  return (
    <main className="min-h-screen bg-[#F7F5F0]">
      <section className="bg-[#002F6C] pb-24 pt-16 md:pb-32 md:pt-24 px-4">
        <div className="w-10/12 lg:w-8/12 mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="block h-[2px] w-5 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-base md:text-lg tracking-[0.2em] uppercase font-semibold">
              Community Recap · 30 November 2026
            </span>
          </div>

          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-snug mb-4">
            Celebrating New Citizens at{" "}
            <span className="text-[#9FD3F2]">Musiikkitalo Fuuga</span>
          </h1>

          <p className="text-[#9FD3F2] text-lg md:text-xl lg:text-2xl italic font-semibold mb-8">
            Suomen kansalaisuuden saaneiden ja itsenäisyyden juhla
          </p>

          <p className="text-white/90 text-lg md:text-xl lg:text-2xl leading-relaxed mb-5 w-full lg:w-10/12">
            On Monday 30 November 2026, EarthAngels of Finland ry attended the
            City of Turku's Finnish Citizenship and Independence Celebration at
            Musiikkitalo Fuuga. For the first time, the city brought two
            long-standing traditions together in one evening: the celebration
            for people who have received Finnish citizenship, and the
            multicultural Independence Day celebration.
          </p>

          <p className="text-white/80 text-lg md:text-xl leading-relaxed w-full lg:w-10/12">
            It was an evening about belonging, and our team was proud to be in
            the room. We were also honoured to have our photo taken with Piia
            Elo, the Mayor of Turku.
          </p>
        </div>
      </section>

      <section className="relative z-10 -mt-12 px-4 md:-mt-16">
        <div className="w-10/12 lg:w-8/12 mx-auto grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((f) => (
            <div
              key={f.label}
              className="rounded-2xl border border-[#E2DDD5] bg-white p-5 shadow-lg md:p-6"
            >
              <span className="mb-3 block text-3xl">{f.icon}</span>
              <p className="mb-1 text-xs uppercase tracking-widest text-[#6B7280]">
                {f.label}
              </p>
              <p className="text-base font-bold leading-snug text-[#0B1D13] md:text-lg">
                {f.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="w-10/12 lg:w-8/12 mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <span className="block h-[2px] w-5 bg-[#0097D0]" />
            <span className="text-[#0097D0] text-base md:text-lg tracking-[0.2em] uppercase font-semibold">
              Moments from the Evening
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_1.7fr_1fr] md:items-center md:gap-6">
            <div className="order-2 flex flex-col gap-3 md:order-1 md:gap-6">
              <img
                src={Fuuga1}
                alt="EarthAngels of Finland at the Finnish Citizenship and Independence Celebration"
                className="h-auto w-full rounded-2xl shadow-md"
              />
              <img
                src={Fuuga2}
                alt="Guests at the Finnish Citizenship and Independence Celebration at Musiikkitalo Fuuga"
                className="h-auto w-full rounded-2xl shadow-md"
              />
            </div>

            <figure className="order-1 col-span-2 overflow-hidden rounded-2xl border-4 border-white bg-[#002F6C] shadow-2xl md:order-2 md:col-span-1">
              <img
                src={WithPiiaElo}
                alt="The EarthAngels of Finland team with Turku Mayor Piia Elo"
                className="h-auto w-full"
              />
              <figcaption className="px-5 py-4 text-center">
                <p className="text-lg font-extrabold text-white md:text-xl">
                  With Turku Mayor Piia Elo
                </p>
                <p className="mt-1 text-sm text-[#9FD3F2] md:text-base">
                  The EarthAngels of Finland team
                </p>
              </figcaption>
            </figure>

            <div className="order-3 flex flex-col gap-3 md:gap-6">
              <img
                src={Fuuga3}
                alt="Moment from the Finnish Citizenship and Independence Celebration"
                className="h-auto w-full rounded-2xl shadow-md"
              />
              <img
                src={Fuuga4}
                alt="Moment from the celebration at Musiikkitalo Fuuga"
                className="h-auto w-full rounded-2xl shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 md:py-24">
        <div className="w-10/12 lg:w-8/12 mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="block h-[2px] w-5 bg-[#0097D0]" />
            <span className="text-[#0097D0] text-base md:text-lg tracking-[0.2em] uppercase font-semibold">
              About the Celebration
            </span>
          </div>

          <h2 className="mb-6 text-3xl font-extrabold leading-snug text-[#0B1D13] md:text-4xl lg:text-5xl">
            A Turku Tradition, Made Bigger
          </h2>

          <p className="mb-12 w-full text-lg leading-relaxed text-[#4B5563] md:text-xl lg:w-10/12 lg:text-2xl">
            Turku held the first citizenship celebration in Finland back in
            2004, and the city has been welcoming its new citizens ever since.
            This year's evening carried that tradition forward in a new form,
            joining it with the multicultural Independence Day celebration.
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {HIGHLIGHTS.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl border border-[#E2DDD5] bg-[#F7F5F0] p-6 md:p-8"
              >
                <span className="mb-4 block text-4xl">{h.icon}</span>
                <h3 className="mb-3 text-xl font-extrabold leading-snug text-[#0B1D13] md:text-2xl">
                  {h.title}
                </h3>
                <p className="text-base leading-relaxed text-[#4B5563] md:text-lg">
                  {h.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#002F6C] px-4 py-16 md:py-24">
        <div className="w-10/12 lg:w-8/12 mx-auto text-center">
          <h2 className="mb-6 text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
            Belonging Is Built Together
          </h2>
          <p className="mx-auto mb-4 max-w-3xl text-lg leading-relaxed text-white/90 md:text-xl">
            EarthAngels of Finland exists to celebrate and support the people
            who make Finland home. Evenings like this one show what that looks
            like in practice.
          </p>
          <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-white/80 md:text-xl">
            Congratulations to everyone celebrated that night, and thank you to
            the City of Turku for bringing the community together.
          </p>
          <NavLink
            to="/events"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#C9A84C] px-8 py-4 text-base font-semibold text-[#0B1D13] transition-all duration-300 hover:bg-white md:text-lg"
          >
            See Our Upcoming Events →
          </NavLink>
        </div>
      </section>
    </main>
  );
};

export default Fuuga;
