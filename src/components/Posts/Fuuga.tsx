import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import WithPiiaElo from "../../assets/withPiia_Elo_.jpg";
import Fuuga1 from "../../assets/Fuuga1.jpg";
import Fuuga2 from "../../assets/Fuuga2.jpg";
import Fuuga3 from "../../assets/Fuuga3.jpg";
import Fuuga4 from "../../assets/Fuuga4.jpg";

type Fact = { label: string; value: string };
type Highlight = { title: string; body: string };

const FACT_ICONS = ["📅", "🕔", "📍", "🏛️"];
const HIGHLIGHT_ICONS = ["🤝", "🏆", "🗣️"];

const Fuuga = () => {
  const { t } = useTranslation();
  const facts = t("fuuga.facts", { returnObjects: true }) as unknown as Fact[];
  const highlights = t("fuuga.highlights", {
    returnObjects: true,
  }) as unknown as Highlight[];

  return (
    <main className="min-h-screen bg-[#F7F5F0]">
      <section className="bg-[#002F6C] pb-24 pt-16 md:pb-32 md:pt-24 px-4">
        <div className="w-10/12 lg:w-8/12 mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className="block h-[2px] w-5 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-base md:text-lg tracking-[0.2em] uppercase font-semibold">
              {t("fuuga.label")}
            </span>
          </div>

          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-snug mb-4">
            {t("fuuga.title")}{" "}
            <span className="text-[#9FD3F2]">{t("fuuga.titleAccent")}</span>
          </h1>

          <p className="text-[#9FD3F2] text-lg md:text-xl lg:text-2xl italic font-semibold mb-8">
            {t("fuuga.fiName")}
          </p>

          <p className="text-white/90 text-lg md:text-xl lg:text-2xl leading-relaxed mb-5 w-full lg:w-10/12">
            {t("fuuga.intro1")}
          </p>

          <p className="text-white/80 text-lg md:text-xl leading-relaxed w-full lg:w-10/12">
            {t("fuuga.intro2")}
          </p>
        </div>
      </section>

      <section className="relative z-10 -mt-12 px-4 md:-mt-16">
        <div className="w-10/12 lg:w-8/12 mx-auto grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className="rounded-2xl border border-[#E2DDD5] bg-white p-5 shadow-lg md:p-6"
            >
              <span className="mb-3 block text-3xl">{FACT_ICONS[i]}</span>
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
              {t("fuuga.galleryLabel")}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_1.7fr_1fr] md:items-center md:gap-6">
            <div className="order-2 flex flex-col gap-3 md:order-1 md:gap-6">
              <img
                src={Fuuga1}
                alt={t("fuuga.alt.team")}
                className="h-auto w-full rounded-2xl shadow-md"
              />
              <img
                src={Fuuga2}
                alt={t("fuuga.alt.guests")}
                className="h-auto w-full rounded-2xl shadow-md"
              />
            </div>

            <figure className="order-1 col-span-2 overflow-hidden rounded-2xl border-4 border-white bg-[#002F6C] shadow-2xl md:order-2 md:col-span-1">
              <img
                src={WithPiiaElo}
                alt={t("fuuga.alt.mayor")}
                className="h-auto w-full"
              />
              <figcaption className="px-5 py-4 text-center">
                <p className="text-lg font-extrabold text-white md:text-xl">
                  {t("fuuga.mayorCaption")}
                </p>
                <p className="mt-1 text-sm text-[#9FD3F2] md:text-base">
                  {t("fuuga.mayorSub")}
                </p>
              </figcaption>
            </figure>

            <div className="order-3 flex flex-col gap-3 md:gap-6">
              <img
                src={Fuuga3}
                alt={t("fuuga.alt.moment")}
                className="h-auto w-full rounded-2xl shadow-md"
              />
              <img
                src={Fuuga4}
                alt={t("fuuga.alt.celebration")}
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
              {t("fuuga.aboutLabel")}
            </span>
          </div>

          <h2 className="mb-6 text-3xl font-extrabold leading-snug text-[#0B1D13] md:text-4xl lg:text-5xl">
            {t("fuuga.aboutTitle")}
          </h2>

          <p className="mb-12 w-full text-lg leading-relaxed text-[#4B5563] md:text-xl lg:w-10/12 lg:text-2xl">
            {t("fuuga.aboutBody")}
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {highlights.map((h, i) => (
              <div
                key={h.title}
                className="rounded-2xl border border-[#E2DDD5] bg-[#F7F5F0] p-6 md:p-8"
              >
                <span className="mb-4 block text-4xl">
                  {HIGHLIGHT_ICONS[i]}
                </span>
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
            {t("fuuga.closingTitle")}
          </h2>
          <p className="mx-auto mb-4 max-w-3xl text-lg leading-relaxed text-white/90 md:text-xl">
            {t("fuuga.closing1")}
          </p>
          <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-white/80 md:text-xl">
            {t("fuuga.closing2")}
          </p>
          <NavLink
            to="/events"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#C9A84C] px-8 py-4 text-base font-semibold text-[#0B1D13] transition-all duration-300 hover:bg-white md:text-lg"
          >
            {t("fuuga.cta")} →
          </NavLink>
        </div>
      </section>
    </main>
  );
};

export default Fuuga;
