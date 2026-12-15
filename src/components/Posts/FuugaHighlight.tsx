import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import WithPiiaElo from "../../assets/withPiia_Elo_.jpg";

const FuugaHighlight = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-[#F7F5F0] px-4 py-10 md:py-14">
      <div className="w-10/12 lg:w-9/12 mx-auto overflow-hidden rounded-2xl bg-[#002F6C] shadow-xl md:grid md:grid-cols-[2fr_3fr]">
        <div className="relative h-64 md:h-auto">
          <img
            src={WithPiiaElo}
            alt={t("fuugaHighlight.alt")}
            className="absolute inset-0 h-full w-full object-cover object-bottom md:static md:h-full md:object-contain"
          />
        </div>

        <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A84C] md:text-base">
            {t("fuugaHighlight.label")}
          </span>

          <h2 className="text-2xl font-extrabold leading-snug text-white md:text-3xl">
            {t("fuugaHighlight.title")}
          </h2>

          <p className="text-base leading-relaxed text-white/85 md:text-lg">
            {t("fuugaHighlight.body")}
          </p>

          <div className="pt-2">
            <NavLink
              to="/posts/fuuga"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-7 py-3 text-base font-semibold text-[#0B1D13] transition-all duration-300 hover:bg-white"
            >
              {t("fuugaHighlight.cta")} →
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FuugaHighlight;
