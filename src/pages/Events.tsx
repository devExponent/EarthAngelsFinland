import { useState } from "react";
import { useTranslation } from "react-i18next";

import OpeningIMG from "../assets/OpeningDayIMG.jpg";
import Eventcard from "../components/Eventcard";
import BlackWomen from "../assets/BlackWomen.jpg";
import MovieIMG from "../assets/MovieIMG.jpg";
import ChildrenIMG from "../assets/ChildrenIMG.jpg";
import OpenMic from "../assets/OpenMIC.jpg";
import Workshop from "../assets/Workshop.jpg";
import Thomas from "../assets/Thomas.jpg";
import EventBGG from "../assets/EventBGG.jpeg";
import SoundofSouth from "../assets/SoundsOfSouth2.jpeg";
import Rapu from "../assets/RapuExtravaganza.png";
import HerSpace from "../assets/HerSpace.png";
import Blacktie from "../assets/Black Tie Awards Gala (Website).png";
import OpeningDay27 from "../assets/OpeningDay 2027.png";
import OpeningDay27Suomeksi from "../assets/OpeningDay27Suom.png";
import valentinePic from "../assets/Valentine.png";
import BlacktieSuomeksi from "../assets/Black Tie Awards Gala SUOMEKS.png";
import MovieNgt from "../assets/Movie night.png";
import ImmigrationImg from "../assets/Immigration.png";
import WhyNowImg from "../assets/WhyNowImg.png";

const LIBRARY_STUDIO = "Turku Main Library Studio, Linnankatu 2, 20100 Turku";

const EVENT_2027 = [
  {
    id: 11,
    image: OpeningDay27,
    imageFi: OpeningDay27Suomeksi,
    title: "Opening Day: Echoes and Rhythms",
    date: "2027-02-06",
    time: "11:00 - 15:00",
    location: LIBRARY_STUDIO,
    description:
      "Join us for the opening day of Say It Loud Black History Month 2027, in celebration of Men in Turku. The day marks the official opening of the Say Their Names exhibition and highlights Sami National Day, with a drumming performance, acts from Sami, Roma, African, Nordic, Arab, Asian, and American communities, a snack buffet, and an open audience Q and A.",
    link: "https://forms.gle/zJoqJdhXkC2ySjSaA",
    type: "seminar",
  },
  {
    id: 12,
    image: WhyNowImg,
    title: "Black History: Why Now, Why Finland?",
    date: "2027-02-10",
    time: "15:00 - 18:00",
    location: LIBRARY_STUDIO,
    description:
      "An educational community discussion for teachers and students on Black History: why now, and why Finland? Come to learn, ask questions, and share your perspective in an open conversation at the Turku Main Library studio.",
    link: "https://forms.gle/zJoqJdhXkC2ySjSaA",
    type: "workshop",
  },
  {
    id: 13,
    image: valentinePic,
    title: "Valentine's Day Celebration with Open Night Revisited",
    date: "2027-02-13",
    time: "11:00 - 15:00",
    location: LIBRARY_STUDIO,
    description:
      "Get together to network, meet new friends, and celebrate music at this Valentine's Day celebration with Open Night revisited. The 2026 performers will be there to make your day complete, and snacks will be served.",
    link: "https://forms.gle/zJoqJdhXkC2ySjSaA",
    type: "performance",
  },
  {
    id: 14,
    image: ImmigrationImg,
    title: "A Community Town Hall: Immigration, Pros and Cons",
    date: "2027-02-18",
    time: "16:00 - 19:00",
    location: LIBRARY_STUDIO,
    description:
      "A community town hall on immigration in Finland, looking at the pros and cons. Share what's on your mind and hear what others in the community have to say in an open discussion.",
    link: "https://forms.gle/zJoqJdhXkC2ySjSaA",
    type: "workshop",
  },
  {
    id: 15,
    image: MovieNgt,
    title: "Movie Night",
    date: "2027-02-20",
    time: "13:00 - 16:00",
    location: LIBRARY_STUDIO,
    description:
      "Come share an entertaining movie with the community and, at the same time, enlighten yourself with new awakening thoughts. A relaxed afternoon to watch, reflect, and connect.",
    link: "https://forms.gle/zJoqJdhXkC2ySjSaA",
    type: "movie",
  },
  {
    id: 16,
    image: Blacktie,
    imageFi: BlacktieSuomeksi,
    title: "Grand Finale: Echoes and Rhythms Black Tie Awards Gala",
    date: "2027-02-27",
    time: "18:00 - 22:00",
    location: "Taiteen Talo Main Hall, Nunnankatu 4, 20700 Turku, Finland",
    description:
      "The Grand Finale of Say It Loud Black History Month 2027 at Taiteen Talo Main Hall. Enjoy a red carpet welcome, a viewing of the Say Their Names exhibition featuring the Men in Turku award nominees, a gala dinner, the awards ceremony, and a cultural celebration with DJ, music, and dance.",
    link: "https://docs.google.com/forms/d/e/1FAIpQLScb2mvIImx3O1607rBjv8S0jye2VdpTu0G9rbJESKGNCmNU3A/viewform",
    type: "social",
  },
];

const EVENTS_2026 = [
  {
    id: 10,
    image: HerSpace,
    title: "Her Space Retreat 2026",
    date: "2026-09-26",
    time: "10:00 - 17:00",
    location: "Taiteen Talo, Nunnankatu 4, 20700 Turku",
    description:
      "A full-day seminar on Women's Health on a Holistic Basis, bringing together researchers, nurses, therapists, and lived-experience voices for a day of learning, healing, and connection. Featuring speakers including Emma Tamankang, Momma Aria Arai, Elizabeth Eta Ph.D, Selene Gama, Zainab Shahbaz, Floriane Kamto, and Heidi Layne Ph.D. Contact info@earthangelsfinland.com for more information.",
    type: "seminar",
    link: "https://www.eventbrite.fi/e/1989138655264?aff=oddtdtcreator",
  },
  {
    id: 8,
    image: SoundofSouth,
    title: "Sounds of South Festival, Cultural Street Parade",
    date: "2026-07-10",
    time: "15:00",
    location: "Turku Market Square",
    description:
      "Join the Cultural Street Parade at the Turku Cultural Carnival 2026. We welcome cultural groups and individuals to showcase their traditions, music, dance, and cultural expressions from Africa, South America, or the Caribbean. The parade route runs from Market Square through Kauppiaskatu, Library Bridge, Länttinen Pitkäkatu, and Nunnankatu. There is an optional competition eligible only for registered groups, with winners announced at the closing ceremony, judged on authenticity, costume and presentation, and entertainment value. Registration fee for groups who want to compete is 100€, with a registration deadline of 15 June 2026. The fashion show will not be missed, with Omono's Fashion Concepts providing one of a kind fashions, co coordinating with RemixGear who will highlight innovative fashions from their extensive line.",
    type: "festival",
    link: "https://www.soundsofsouth.fi",
  },
  {
    id: 9,
    image: Rapu,
    title: "Rapu Extravaganza, Traditional Crayfish Party",
    date: "2026-09-26",
    time: "19:00 - 23:30",
    location:
      "Taiteen Talo, Basement Factory Auditorium, Nunnankatu 4, 20700 Turku",
    description:
      "Perinteiset Rapujuhlat. Come eat, sing, and have fun at this traditional Finnish crayfish party. The evening includes shots of vodka, non-alcoholic beverages, and sparkling wine, alongside a full crayfish dinner. Funny hats and bibs are encouraged, and you are welcome to dress in your favourite cultural attire — dress code is Red, White, Yellow or Blue. There will also be a karaoke battle where the audience favourite wins a prize. Early bird ticket is €10 online (expires 23 Sep) and €15 at the gate. Only 50 spots available so reserve yours early.",
    type: "social",
    link: "",
  },
  {
    id: 1,
    image: EventBGG,
    title: "Say it Loud, Opening Day Celebration",
    date: "2026-02-07",
    time: "11:00 - 12:45",
    location: "Turku City Main Library, 2nd Floor",
    description:
      "This special exhibition features three diverse women artists residing in Finland. Aino Keinänen, from Finland Nayeli Ortiz, from Mexico, and Natalia Ochoa from Peru. Each artist brings her special aspect and artistic inspiration to their exhibits will highlight their skill of painting, photography, and sculpture. The opening day will consist of an opening speech by Dr. Theresia Bilola. The TUNISIAN AMBASSADOR, Ambassador Hajjaji will be the Keynote Speaker. The entertainment will be provided by a Ukrainian musician, performance by a singer from Indonesia accompanied by a pianist from Turkey. The showstopper will be a Fashion show with couture designs by OMONO'S FASHION CONCEPTS.",
    type: "exhibition",
    link: "https://www.eventbrite.com/e/2026-say-it-loud-black-history-month-in-celebration-of-women-of-color-tickets-1980220341347?aff=odcleoeventsincollection&keep_tld=1",
  },
  {
    id: 2,
    image: BlackWomen,
    title: '"Say Their Names" - Women of Color Exhibition Opening',
    date: "2026-02-07",
    time: "12:50 - 13:15",
    location: "Turku City Main Library, 1st Floor",
    description:
      "The day continues the first floor in the lobby and studio with an opening speech by Hope Nwosu. The exhibition features the achievements of Women of Colour from various countries. Diversity, Equity and Inclusion, are being dismantled and it will be very difficult to find information about achievements in the future. In this exhibit we present groundbreaking women of International and diverse backgrounds who have excelled against all odds, in many facets of industries including Literature, Medicine, Politics, Inventions, Entrepreneurship, and Military Service.",
    type: "exhibition",
    link: "https://www.eventbrite.com/e/2026-say-it-loud-black-history-month-in-celebration-of-women-of-color-tickets-1980220341347?aff=odcleoeventsincollection&keep_tld=1",
  },
  {
    id: 3,
    image: Thomas,
    title: "Panel Discussion: Why Research Marginalized History?",
    date: "2026-02-07",
    time: "13:30 - 16:30",
    location: "Turku City Main Library, 1st Floor Studio",
    description:
      "Moderated by Thomas B. Sama PhD. Discussion on the importance of teaching inclusive history and lessons Finland can learn from inclusive historical narratives. Do people understand why books, achievements, websites and historical facts about the people of color are being dismantled? What lessons can Finland learn from the lack of teaching a more inclusive historical narrative? We hope this will help in accomplishing and reaching the objective, which is equitable integration.",
    type: "workshop",
    link: "https://www.eventbrite.com/e/2026-say-it-loud-black-history-month-in-celebration-of-women-of-color-tickets-1980220341347?aff=odcleoeventsincollection&keep_tld=1",
  },
  {
    id: 4,
    image: ChildrenIMG,
    title: "Children's Face-painting Workshop",
    date: "2026-02-11",
    time: "16:00 - 18:30",
    location: "Turku City Main Library (Studio)",
    description:
      "Bring your children for an afternoon of fun while they express their inner artist through face painting. Our professional artist will be on hand to guide your child about how to use color to express feelings and how to use paper to first make a drawing then paint the drawing on their face.",
    type: "workshop",
    link: "https://www.eventbrite.com/e/childrens-face-painting-workshop-tickets-1980309682569?aff=odcleoeventsincollection&keep_tld=1",
  },
  {
    id: 5,
    image: MovieIMG,
    title: "Movie Night: Shirley Chisholm Documentary",
    date: "2026-02-15",
    time: "14:00 - 18:00",
    location: "Turku City Main Library (Studio)",
    description:
      "This year's movie is a documentary about the achievements of Shirley Chisholm. This is intended to be thought provoking, educational and inspiring. Take time out for an escape with a movie about this legendary lady.",
    type: "movie",
    link: "https://www.eventbrite.com/e/movie-night-tickets-1980309985475?aff=odcleoeventsincollection&keep_tld=1",
  },
  {
    id: 6,
    image: Workshop,
    title: "Workshop: Understanding Privilege",
    date: "2026-02-25",
    time: "16:00 - 19:00",
    location: "Turku City Main Library (Studio)",
    description:
      "Led by PhD Heidi Layne. Explore how discrimination impacts psychological well-being and society as a whole. Who benefits? How does it hurt society as a whole? This workshop demonstrates how harmful discrimination is to one's psychological well being.",
    type: "workshop",
    link: "https://www.eventbrite.com/e/workshop-understanding-privilege-tickets-1980312348543?aff=odcleoeventsincollection&keep_tld=1",
  },
  {
    id: 7,
    image: OpenMic,
    title: "International Open Mic Youth Night",
    date: "2026-02-27",
    time: "17:00 - 20:00",
    location: "Vimma Youth House, Aurakatu 16, Turku",
    description:
      "Come and join an evening of entertainment, with you as one of the stars. Take this opportunity to garner stage experience and test your talent. The city and our production team will be in contact with music schools, clubs, organizations and media so that this call for artists reaches everyone. Come and support your Favorite artist. All communities are invited to be very active in supporting these young artists. Remember the age limit is 29 years. So, if you can dance, sing, do magic, acrobatics, play an instrument, or recite a poem, artists from all talents should come and represent their native country and heritage. You could leave with the trophy and cash prize of 1st 200€, 2nd 150€, and 3rd 100€. Celebrity judges will be on hand to give their professional opinion of all performances fairly. There will be a buffet, and plenty of music. Tickets will go on sales from January 15th. Early bird tickets will be sold for 10€ online and 15€ at the event day.",
    type: "performance",
    link: "https://www.eventbrite.com/e/international-open-mic-youth-night-competition-tickets-1980313720647?aff=odcleoeventsincollection&keep_tld=1",
  },
];

const ALL_EVENTS = [...EVENT_2027, ...EVENTS_2026];

const getEventImage = (
  event: { image: string; imageFi?: string },
  isFinnish: boolean,
) => (isFinnish && event.imageFi ? event.imageFi : event.image);

export default function Events() {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("upcoming");
  const { t, i18n } = useTranslation();
  const isFinnish = i18n.resolvedLanguage === "fi";

  const now = new Date();
  const filtered = ALL_EVENTS.filter((event) => {
    const eventDate = new Date(event.date);
    if (filter === "upcoming") return eventDate >= now;
    if (filter === "past") return eventDate < now;
    return true;
  });

  const localized = filtered.map((event) => ({
    ...event,
    image: getEventImage(event, isFinnish),
    title: t(`events.items.${event.id}.title`, { defaultValue: event.title }),
    description: t(`events.items.${event.id}.description`, {
      defaultValue: event.description,
    }),
    location:
      event.location === LIBRARY_STUDIO
        ? t("events.libraryStudio", { defaultValue: LIBRARY_STUDIO })
        : t(`events.items.${event.id}.location`, {
            defaultValue: event.location,
          }),
  }));

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center blur-xl scale-110"
        style={{ backgroundImage: `url(${OpeningIMG})` }}
      />

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 space-y-6 py-30 w-10/12 md:w-6/12 mx-auto text-white">
        <div>
          <h1 className="text-3xl font-extrabold">
            {t("events.title", { defaultValue: "Events" })}
          </h1>
          <p className="mt-2 font-bold text-2xl">
            {t("events.subtitle", {
              defaultValue:
                'Join us for "Say It Loud" Black History Month celebration in February 2027',
            })}
          </p>
        </div>

        <div className="flex gap-2 border-b border-gray-500 pb-4">
          {(["all", "upcoming", "past"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={[
                "rounded-lg px-4 py-2 font-medium transition",
                filter === tab
                  ? "bg-amber-600 text-white"
                  : "text-white bg-black hover:bg-blue-300 hover:text-black",
              ].join(" ")}
            >
              {t(`events.tabs.${tab}`, {
                defaultValue: tab.charAt(0).toUpperCase() + tab.slice(1),
              })}
            </button>
          ))}
        </div>

        <div className="mx-auto w-full md:w-2/3">
          <Eventcard filtered={localized} />
        </div>
      </div>
    </section>
  );
}
