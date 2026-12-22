import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        events: "Events",
        about: "About",
        contact: "Contact",
      },

      home: {
        hero: {
          title: "Welcome to Earth Angels of Finland RY",
          subtitle:
            "Celebrate the achievements of marginalised people including the elderly, LGBTQ+, and people of color through education, events, and cultural exchanges.",
          ctaEvents: "Browse Events",
          ctaLearnMore: "Learn More",
        },

        mission: {
          kicker: "OUR MISSION",
          title:
            "Building Confidence, Belonging, and Understanding through Educational Events",
          body: "Founded in 2003 in Helsinki, Earth Angels of Finland ry works to improve the well-being of immigrants and marginalized communities through education, visibility, and cultural exchange. We educate immigrants, students, youth, and indigenous Finnish people of all ages about the achievements of people of color. Our objective is to bring untold history and contributions to the next generation.\n\nThrough our yearly programs like 'Say It Loud!', 'Black History Month', 'Juneteenth', and 'International Open Mic Youth Night Competition', we also produce various exhibitions and workshops. We highlight the legacies of our ancestors and descendants affected by the Transatlantic slave trade. Sharing these achievements strengthens self-esteem for marginalized communities and supports broader acceptance by challenging the false idea that these communities have not contributed to humanity's progress.",
        },

        impact: {
          title: "What We Do",
          subtitle:
            "Earth Angels of Finland brings people together through education and events that celebrate achievements and strengthen belonging.",
          items: [
            {
              title: "Community Well‑Being",
              body: "Supporting the well‑being of immigrants and marginalized communities through connection, visibility, and shared cultural understanding.",
            },
            {
              title: "Education & Awareness",
              body: "Educating people of all ages about the achievements of people of color—helping restore histories that have been diminished or erased.",
            },
            {
              title: "Yearly “Say It Loud” Events",
              body: "Producing high‑quality annual programs that spotlight untold contributions and inspire pride, confidence, and acceptance across communities.",
            },
          ],
        },

        join: {
          title:
            "Join our mission. Educate, Celebrate, Empower. Get Started Today.",
          emailLabel: "Email:",
          callLabel: "Call Anytime:",
          ctaEvents: "BROWSE EVENTS",
          ctaGetInvolved: "GET INVOLVED",
        },
      },

      contact: {
        label: "CONTACT",
        title: "Get in touch",
        subtitle:
          "Questions about our work, partnerships, volunteering, or upcoming events? Send a message and the Earth Angels Finland team will reply as soon as possible.",
        form: {
          name: "Name",
          email: "Email address",
          message: "Message",
          submit: "Submit",
        },
        cards: {
          email: {
            title: "Email",
            line1: "earthangels@earthangelsfinland.org",
          },
          phone: {
            title: "Phone",
            line1: "+358 45 179 6881",
          },
          address: {
            title: "Address",
            line1: "Nunnankatu 4, Turku",
            line2: "Finland",
          },
        },
      },

      contactExtras: {
        visit: {
          kicker: "VISIT",
          title: "Visit our office in Turku",
          body: "Earth Angels of Finland was founded in 2003 to improve the well‑being of immigrants and marginalized communities through education and cultural events, including our yearly “Say It Loud” program.",
          cta: "GET DIRECTIONS",
        },
        hours: {
          badge: "HOURS",
          monFri: { title: "Monday – Friday", detail: "By appointment" },
          sat: { title: "Saturdays", detail: "Event days (see Events page)" },
          sun: { title: "Sundays", detail: "Closed" },
        },
        faq: {
          kicker: "FAQ",
          title: "Frequently Asked Questions",
          empty: "FAQ content is not available yet.",
          items: [
            {
              q: "What is Earth Angels of Finland?",
              a: "Earth Angels of Finland is an organization founded in 2003 that focuses on improving the well‑being of immigrants and marginalized communities through education and community programs.",
            },
            {
              q: "What is “Say It Loud”?",
              a: "“Say It Loud” is our yearly high‑quality Black History Month program in Finland that highlights unknown history and the achievements of people of color and other marginalized groups.",
            },
            {
              q: "Where is the 2026 “Say It Loud” event planned?",
              a: "The 2026 program is planned to take place in Turku, Finland, the former capital of Finland.",
            },
            {
              q: "What will the 2026 program include?",
              a: "The month-long program includes exhibitions, a panel discussion, workshops (including children’s activities), a documentary movie night, and an International Open Mic Youth Night competition.",
            },
            {
              q: "Who is featured in the 2026 movie night?",
              a: "The 2026 movie night features a documentary about Shirley Chisholm, the first Black woman to run for president of the United States.",
            },
          ],
        },
        imageCard: {
          kicker: "EARTH ANGELS FINLAND",
          title: "Education, belonging, and cultural exchange",
          body: "We help make marginalized histories visible and strengthen acceptance by sharing achievements that have been diminished or erased.",
        },
      },

      about: {
        kicker: "WHO WE ARE",
        title: "About Earth Angels Finland",
        body1:
          "Earth Angels of Finland was established in 2003 in Helsinki to improve the well-being of immigrants and marginalized communities through education and community programming.",
        body2:
          "We educate people of all ages about the achievements of people of color and bring unknown history and contributions to the forefront through yearly events like “Say It Loud,” hosted during February.",
        bullets: [
          "Education that strengthens confidence and belonging.",
          "Programs and events that make untold achievements visible.",
        ],
        cards: {
          mission: {
            title: "Our Commitment",
            body: "To improve well-being and acceptance by educating communities in Finland about the achievements of people of color and other marginalized groups.",
          },
          vision: {
            title: "Our vision",
            body: "A Finland where inclusive history is valued, younger generations feel proud of their heritage, and communities grow through understanding and cultural exchange.",
          },
          story: {
            title: "Our story",
            body: "“Say It Loud” began as a Black History Month program and has expanded to highlight overlooked legacies across marginalized groups—bringing the 2026 program to Turku with a special focus on Women of Color and Shirley Chisholm.",
          },
        },
        gallery: {
          title: "Our Gallery",
        },
      },

      team: {
        title: "Meet OUR TEAM",
        subtitle: "The people behind our programs, events, and community work.",
      },

      bhm: {
        hero: {
          title: "Say It Loud: Black History Month 2027",
          theme: "- Echoes and Rhythms",
          subtitle:
            "Celebrating Men in Turku across seven cultural backgrounds",
          opening:
            "Opening Programme: FEBRUARY 01-28, 2027 at Turku Main Library (Linnankatu 2, Turku, Finland)",
          dates:
            "Opening Day: FEBRUARY 06, 2027 • Final Exhibition: FEBRUARY 27, 2027",
          cta: "Explore February Programme",
          imageAlt:
            "Illustration of men from seven cultural backgrounds in Turku",
        },
        pillars: {
          title: "Our Mission and Three Pillars",
          subtitle:
            "Building inclusion, celebrating cultural heritage, and empowering communities across Finland.",
          wellBeing: "Community Well-Being",
          education: "Education and Awareness",
          productions: "Annual Cultural Productions",
        },
        productions: {
          title: "Current and Upcoming 2027 Productions",

          nominate: {
            imageAlt: "Hands holding the earth, nominate an EarthAngel",
            title: "Nominate an EarthAngel",
            deadline: "Deadline: December 15, 2026",
            cta: "Nominate Now",
            closed: "Nominations closed",
          },

          exhibition: {
            imageAlt: "Say It Loud Black History Month 2027 programme poster",
            title: "Exhibition and Feb Programme",
            details: "Opens FEBRUARY 06, 2027 • Turku Main Library",
            cta: "View Full Schedule",
          },
          blackTie: {
            title: "Say It Loud: Black Tie",
            details:
              "FEBRUARY 27, 2027 • Taiteen Talo Main Hall (Nunnankatu 4, 20700, Turku, Finland)",
            earlyBird: "Discounted early-bird tickets available!",
            getTickets: "Get tickets here!",
            doorPrice: "Tickets at front door: € 60.00/pax.",
          },
        },
        volunteer: {
          title: "Volunteer and Partner with Us",
          body: "Express your volunteer spirit for 2027 or partner with us to support community impact.",
          cta: "Volunteer with Us",
        },
      },

      fuuga: {
        label: "Community Recap · 30 November 2026",
        title: "Celebrating New Citizens at",
        titleAccent: "Musiikkitalo Fuuga",
        fiName: "Suomen kansalaisuuden saaneiden ja itsenäisyyden juhla",
        intro1:
          "On Monday 30 November 2026, EarthAngels of Finland ry attended the City of Turku's Finnish Citizenship and Independence Celebration at Musiikkitalo Fuuga. For the first time, the city brought two long-standing traditions together in one evening: the celebration for people who have received Finnish citizenship, and the multicultural Independence Day celebration.",
        intro2:
          "It was an evening about belonging, and our team was proud to be in the room. We were also honoured to have our photo taken with Piia Elo, the Mayor of Turku.",
        facts: [
          { label: "Date", value: "Monday, 30 November 2026" },
          { label: "Time", value: "17:00 to 20:00" },
          {
            label: "Venue",
            value:
              "Musiikkitalo Fuuga, Ateljee hall, Itäinen Rantakatu 24, Turku",
          },
          { label: "Organised by", value: "City of Turku" },
        ],
        galleryLabel: "Moments from the Evening",
        mayorCaption: "With Turku Mayor Piia Elo",
        mayorSub: "The EarthAngels of Finland team",
        aboutLabel: "About the Celebration",
        aboutTitle: "A Turku Tradition, Made Bigger",
        aboutBody:
          "Turku held the first citizenship celebration in Finland back in 2004, and the city has been welcoming its new citizens ever since. This year's evening carried that tradition forward in a new form, joining it with the multicultural Independence Day celebration.",
        highlights: [
          {
            title: "Two traditions, one celebration",
            body: "The citizenship celebration and the multicultural Independence Day celebration came together for the first time, creating one shared evening for the whole community.",
          },
          {
            title: "Multicultural and Anti-Racist Act of the Year",
            body: "The city presented its yearly award during the evening. This year it went to MLL's Friend for Immigrant Mothers activity (Ystäväksi maahanmuuttajaäidille), recognising everyday work for multiculturalism and equality in Turku.",
          },
          {
            title: "New citizens' own stories",
            body: "New citizens shared their personal journeys to Finnish citizenship, a reminder that every path is different and every story deserves to be heard.",
          },
        ],
        closingTitle: "Belonging Is Built Together",
        closing1:
          "EarthAngels of Finland exists to celebrate and support the people who make Finland home. Evenings like this one show what that looks like in practice.",
        closing2:
          "Congratulations to everyone celebrated that night, and thank you to the City of Turku for bringing the community together.",
        cta: "See Our Upcoming Events",
        alt: {
          team: "EarthAngels of Finland at the Finnish Citizenship and Independence Celebration",
          guests:
            "Guests at the Finnish Citizenship and Independence Celebration at Musiikkitalo Fuuga",
          mayor: "The EarthAngels of Finland team with Turku Mayor Piia Elo",
          moment:
            "Moment from the Finnish Citizenship and Independence Celebration",
          celebration: "Moment from the celebration at Musiikkitalo Fuuga",
        },
      },

      fuugaHighlight: {
        label: "Latest News",
        title:
          "We attended the Finnish Citizenship and Independence Celebration",
        body: "EarthAngels of Finland ry attended the City of Turku's celebration at Musiikkitalo Fuuga on 30 November 2026, and had our photo taken with Turku Mayor Piia Elo.",
        cta: "Read more",
        alt: "The EarthAngels of Finland team with Turku Mayor Piia Elo",
      },

      footer: {
        meetUs: {
          title: "Meet Us",
          about: "About Us",
          events: "Events",
          contact: "Contact",
        },
        getInvolved: {
          title: "Get Involved",
          volunteer: "Volunteer",
          partner: "Partner With Us",
          sponsor: "Sponsor an Event",
        },
        contact: {
          title: "Contact Us",
          address: "Nunnankatu 4, Turku, Finland",
        },
        bottom: {
          copyright: "Earth Angels of Finland. All Rights Reserved.",
          privacy: "Privacy Policy",
          terms: "Terms",
        },
      },
    },
  },

  fi: {
    translation: {
      nav: {
        home: "Etusivu",
        events: "Tapahtumat",
        about: "Tietoa",
        contact: "Yhteystiedot",
      },

      home: {
        hero: {
          title: "Tervetuloa Earth Angels Finlandiin",
          subtitle:
            "Juhlista marginalisoitujen ihmisten, kuten ikääntyneiden, LGBTQ+-yhteisön jäsenten ja rodullistettujen ihmisten saavutuksia koulutuksen, tapahtumien ja kulttuurivaihdon avulla.",
          ctaEvents: "Selaa tapahtumia",
          ctaLearnMore: "Lue lisää",
        },

        mission: {
          kicker: "MISSIOMME",
          title:
            "Rakennamme itseluottamusta, osallisuutta ja ymmärrystä koulutuksen ja tapahtumien kautta",
          body: "Vuonna 2003 Helsingissä perustettu Earth Angels of Finland ry edistää maahanmuuttajien ja syrjäytymisvaarassa olevien yhteisöjen hyvinvointia koulutuksen, näkyvyyden ja kulttuurivaihdon avulla. Järjestö lisää maahanmuuttajien, opiskelijoiden, nuorten sekä kaikenikäisten suomalaisten ja alkuperäiskansojen edustajien tietoisuutta värillisten ihmisten saavutuksista. Tavoitteenamme on tuoda esiin vaiettua historiaa ja näiden ihmisten merkittävää panosta tuleville sukupolville.\n\nVuosittaisten ohjelmiemme, kuten Say It Loud! -tapahtuman, Black History Month -kuukauden, Juneteenth-juhlan ja International Open Mic Youth Night Competition -kilpailun, lisäksi järjestämme erilaisia näyttelyitä ja työpajoja. Tuomme esiin esi-isiemme ja jälkeläistemme perintöä sekä transatlanttisen orjakaupan vaikutuksia kokeneiden ihmisten historiaa. Näiden saavutusten esiin tuominen vahvistaa syrjäytymisvaarassa olevien yhteisöjen itsetuntoa ja edistää laajempaa hyväksyntää haastamalla virheellisen käsityksen siitä, etteivät nämä yhteisöt olisi edistäneet ihmiskunnan kehitystä.",
        },

        impact: {
          title: "Mitä teemme",
          subtitle:
            "Earth Angels of Finland tuo ihmiset yhteen koulutuksen ja tapahtumien kautta, jotka juhlistavat saavutuksia ja vahvistavat osallisuutta.",
          items: [
            {
              title: "Yhteisön hyvinvointi",
              body: "Tuemme maahanmuuttajien ja marginalisoitujen yhteisöjen hyvinvointia yhteyden, näkyvyyden ja kulttuurisen ymmärryksen avulla.",
            },
            {
              title: "Koulutus ja tietoisuus",
              body: "Koulutamme kaikenikäisiä värillisten ihmisten saavutuksista ja autamme palauttamaan historiaa, jota on vähätelty tai pyyhitty pois.",
            },
            {
              title: "Vuosittaiset “Say It Loud” -tapahtumat",
              body: "Tuotamme korkeatasoisia vuosittaisia ohjelmia, jotka nostavat esiin kertomattomia saavutuksia ja vahvistavat ylpeyttä, itseluottamusta ja hyväksyntää.",
            },
          ],
        },

        join: {
          title:
            "Tule mukaan missioon. Opeta, juhlista, voimaannuta. Aloita jo tänään.",
          emailLabel: "Sähköposti:",
          callLabel: "Soita milloin vain:",
          ctaEvents: "SELAA TAPAHTUMIA",
          ctaGetInvolved: "TULE MUKAAN",
        },
      },

      contact: {
        label: "YHTEYDENOTTO",
        title: "Ota yhteyttä",
        subtitle:
          "Kysymyksiä toiminnastamme, yhteistyöstä, vapaaehtoisuudesta tai tulevista tapahtumista? Lähetä viesti — Earth Angels Finland -tiimi vastaa mahdollisimman pian.",
        form: {
          name: "Nimi",
          email: "Sähköpostiosoite",
          message: "Viesti",
          submit: "Lähetä",
        },
        cards: {
          email: {
            title: "Sähköposti",
            line1: "earthangelsfinland@gmail.com",
            line2: "sayitloudfinland@gmail.com",
          },
          phone: {
            title: "Puhelin",
            line1: "+358 45 179 6881",
          },
          address: {
            title: "Osoite",
            line1: "Nunnankatu 4, Turku",
            line2: "Suomi",
          },
        },
      },

      contactExtras: {
        visit: {
          kicker: "VIERAILU",
          title: "Vieraile toimistollamme Turussa",
          body: "Earth Angels of Finland perustettiin vuonna 2003 parantamaan maahanmuuttajien ja marginalisoitujen yhteisöjen hyvinvointia koulutuksen ja kulttuuritapahtumien avulla, mukaan lukien vuosittainen “Say It Loud” -ohjelma.",
          cta: "HANKI REITTIOHJEET",
        },
        hours: {
          badge: "AUKIOLO",
          monFri: {
            title: "Maanantai – perjantai",
            detail: "Sopimuksen mukaan",
          },
          sat: {
            title: "Lauantait",
            detail: "Tapahtumapäivinä (katso Tapahtumat)",
          },
          sun: { title: "Sunnuntait", detail: "Suljettu" },
        },
        faq: {
          kicker: "UKK",
          title: "Usein kysytyt kysymykset",
          empty: "UKK-sisältöä ei ole vielä saatavilla.",
          items: [
            {
              q: "Mikä on Earth Angels of Finland?",
              a: "Earth Angels of Finland on vuonna 2003 perustettu järjestö, joka edistää maahanmuuttajien ja marginalisoitujen yhteisöjen hyvinvointia koulutuksen ja yhteisöohjelmien kautta.",
            },
            {
              q: "Mikä on “Say It Loud”?",
              a: "“Say It Loud” on vuosittainen Black History Month -ohjelmamme Suomessa, joka nostaa esiin kertomattomia tarinoita sekä värillisten ihmisten ja muiden marginalisoitujen ryhmien saavutuksia.",
            },
            {
              q: "Missä vuoden 2026 “Say It Loud” järjestetään?",
              a: "Vuoden 2026 ohjelma on suunniteltu Turkuun, Suomen entiseen pääkaupunkiin.",
            },
            {
              q: "Mitä vuoden 2026 ohjelma sisältää?",
              a: "Kuukauden ohjelma sisältää näyttelyitä, paneelikeskustelun, työpajoja (myös lapsille), dokumenttielokuvaillan sekä kansainvälisen Open Mic Youth Night -kilpailun.",
            },
            {
              q: "Kuka on esillä vuoden 2026 elokuvaillassa?",
              a: "Vuoden 2026 elokuvaillassa esitetään dokumentti Shirley Chisholmista, joka oli ensimmäinen musta nainen, joka asettui ehdolle Yhdysvaltain presidentiksi.",
            },
          ],
        },
        imageCard: {
          kicker: "EARTH ANGELS FINLAND",
          title: "Koulutusta, osallisuutta ja kulttuurivaihtoa",
          body: "Teemme marginalisoidut historiat näkyviksi ja vahvistamme hyväksyntää jakamalla saavutuksia, jotka on usein sivuutettu tai pyyhitty pois.",
        },
      },

      about: {
        kicker: "KEITÄ OLEMME",
        title: "Tietoa Earth Angels Finlandista",
        body1:
          "Earth Angels of Finland perustettiin vuonna 2003 Helsingissä parantamaan maahanmuuttajien ja marginalisoitujen yhteisöjen hyvinvointia koulutuksen ja yhteisötoiminnan avulla.",
        body2:
          "Koulutamme kaikenikäisiä värillisten ihmisten saavutuksista ja tuomme kertomattomia tarinoita ja panosta esiin vuosittaisten tapahtumien, kuten “Say It Loud”, kautta helmikuussa.",
        bullets: [
          "Koulutus, joka vahvistaa itseluottamusta ja osallisuutta.",
          "Ohjelmat ja tapahtumat, jotka tekevät näkymättömiä saavutuksia näkyviksi.",
        ],
        cards: {
          mission: {
            title: "Sitoumuksemme",
            body: "Parantaa hyvinvointia ja hyväksyntää kouluttamalla Suomessa yhteisöjä värillisten ihmisten sekä muiden marginalisoitujen ryhmien saavutuksista.",
          },
          vision: {
            title: "Visiomme",
            body: "Suomi, jossa inklusiivinen historia nähdään arvokkaana, nuoret voivat olla ylpeitä taustastaan ja yhteisöt vahvistuvat ymmärryksen ja kulttuurivaihdon kautta.",
          },
          story: {
            title: "Tarinaamme",
            body: "“Say It Loud” alkoi Black History Month -ohjelmana ja on laajentunut nostamaan esiin myös muiden marginalisoitujen ryhmien sivuutettuja perintöjä—vuoden 2026 ohjelma tuodaan Turkuun erityisteemana Women of Color ja Shirley Chisholm.",
          },
        },
        gallery: {
          title: "Meidän galleria",
        },
      },

      team: {
        title: "Tapaa tiimimme",
        subtitle:
          "Ihmiset ohjelmiemme, tapahtumiemme ja yhteisötyömme taustalla.",
      },

      bhm: {
        hero: {
          title: "Say It Loud: Black History Month 2027",
          theme: "- Kaikuja ja rytmejä",
          subtitle:
            "Juhlistamme turkulaisia miehiä seitsemästä eri kulttuuritaustasta",
          opening:
            "Avausohjelma: 1.–28.2.2027 Turun pääkirjastossa (Linnankatu 2, Turku, Suomi)",
          dates: "Avajaispäivä: 6.2.2027 • Päätösnäyttely: 27.2.2027",
          cta: "Tutustu helmikuun ohjelmaan",
          imageAlt:
            "Kuvitus Turussa asuvista miehistä seitsemästä eri kulttuuritaustasta",
        },
        pillars: {
          title: "Missiomme ja kolme tukipilaria",
          subtitle:
            "Rakennamme osallisuutta, juhlistamme kulttuuriperintöä ja voimaannutamme yhteisöjä kaikkialla Suomessa.",
          wellBeing: "Yhteisön hyvinvointi",
          education: "Koulutus ja tietoisuus",
          productions: "Vuosittaiset kulttuurituotannot",
        },
        productions: {
          title: "Vuoden 2027 ajankohtaiset ja tulevat tuotannot",

          nominate: {
            imageAlt: "Kädet pitelevät maapalloa, ehdota EarthAngelia",
            title: "Ehdota EarthAngelia",
            deadline: "Määräaika: 15.12.2026",
            cta: "Tee ehdotus nyt",
            closed: "Ehdotusaika on päättynyt",
          },

          exhibition: {
            imageAlt: "Say It Loud Black History Month 2027 -ohjelman juliste",
            title: "Näyttely ja helmikuun ohjelma",
            details: "Avautuu 6.2.2027 • Turun pääkirjasto",
            cta: "Katso koko aikataulu",
          },

          blackTie: {
            title: "Say It Loud: Black Tie",
            details:
              "27.2.2027 • Taiteen talon pääsali (Nunnankatu 4, 20700 Turku, Suomi)",
            earlyBird: "Alennettuja ennakkolippuja saatavilla!",
            getTickets: "Osta liput täältä!",
            doorPrice: "Liput ovelta: 60,00 €/hlö.",
          },
        },
        volunteer: {
          title: "Tule vapaaehtoiseksi tai yhteistyökumppaniksi",
          body: "Lähde mukaan vapaaehtoiseksi vuonna 2027 tai ryhdy yhteistyökumppaniksemme ja tue yhteisöllistä vaikuttavuutta.",
          cta: "Tule vapaaehtoiseksi",
        },
      },

      postsUi: {
        stayUpdated: "Pysy ajan tasalla",
        heading: "Uusimmat EarthAngelsilta",
        subtitle: "Tapahtumia, uutisia ja yhteisön ajankohtaisia asioita.",
        swipe: "Pyyhkäise nähdäksesi lisää",
        readMore: "Lue lisää",
        backHome: "Takaisin etusivulle",
        notFound: "Julkaisua ei löytynyt",
      },

      tags: {
        event: "Tapahtuma",
        community: "Yhteisö",
        news: "Uutiset",
        festival: "Festivaali",
        offer: "Tarjous",
        spotlight: "Kohokohta",
        volunteer: "Vapaaehtoiset",
        award: "Palkinto",
        resource: "Resurssi",
        action: "Toiminta",
      },

      posts: {
        fuuga: {
          title:
            "EarthAngels of Finland osallistui Suomen kansalaisuuden saaneiden ja itsenäisyyden juhlaan",
          description:
            "EarthAngels of Finland ry osallistui Turun kaupungin Suomen kansalaisuuden saaneiden ja itsenäisyyden juhlaan Musiikkitalo Fuugassa.",
        },
        nominateAnEarthAngel: {
          title: "Ehdota Earth Angelia",
          description:
            "Vuoden 2027 Say It Loud Black History Month -tapahtumassa Suomessa juhlistamme turkulaisia miehiä, jotka pitävät yhteisönsä hiljaa koossa. Tiedätkö miehen, joka ansaitsee tulla nähdyksi? Tee ehdotus jo tänään.",
        },
        "mari-lahti-support": {
          title: "EarthAngels tukee Mari Lahtea eduskuntaan",
          description:
            "Tuemme Mari Lahtea hänen pyrkimyksessään eduskuntaan. Hän on yhteisömme todellinen liittolainen, joka on tullut paikalle, kuunnellut ja ryhtynyt toimiin.",
        },
        "Nigeria-independence": {
          title: "Nigeria @66: itsenäisyyspäivä",
          description:
            "Nigeria @66 -itsenäisyyspäivän katsaus. Tapahtuman kuvat ja tarina kokonaisuudessaan.",
        },
        HealthWellness: {
          title: "Hyvinvointipäivä maahanmuuttajille",
          description:
            "Ilmaiset terveystarkastukset ja neuvonta: näin päivä sujui.",
        },
        "Rapu highlights": {
          title: "Rapu Extravaganza",
          description: "Näin rapujuhlat sujuivat.",
        },
        "her-space-retreat-highlights": {
          title: "Her Space Retreat 2026",
          description: "Her Space Retreat: näin päivä sujui.",
        },
        "her-space-retreat": {
          title: "Her Space Retreat 2026",
          description:
            "Koko päivän seminaari naisten terveydestä, paranemisesta ja yhteydestä. Lauantaina 26.9.2026 Taiteen talossa Turussa.",
        },
        "community-spotlight": {
          title: "Rapu Extravaganza ja Momma Arian kunniakirja",
          description:
            "Tule mukaan perinteiseen suomalaiseen rapujuhlaan ja lue, miten Ceci Educare Oy Finland myönsi Momma Arialle kunniakirjan.",
        },
        "chroda-wellbeing-evening": {
          title: "Kulttuurinen hyvinvointi-ilta: CHRODA-viikko 2026",
          description:
            "Tule mukaan CHRODA-viikon päätösiltaan. Illan ohjelmassa on pääpuheita, esityksiä, paneelikeskustelu, muotinäytös ja palkintojenjako Malmitalossa Helsingissä 12.9.2026.",
        },
        "board-meeting": {
          title: "EarthAngels tapasi Mari Lahden, Turun kaupunki",
          description:
            "Onnistunut tapaaminen Turun kaupungin kanssa, jossa käsiteltiin mielenterveyttä, naisten terveyttä, kulttuurista integraatiota ja ikääntyneiden tukea.",
        },
        "sounds-of-south": {
          title: "Sounds of South -festivaali: kulttuurikatukulkue",
          description:
            "Näytä perintösi Turun kulttuurikarnevaalissa. 10.7.2026, lähtö Turun kauppatorilta.",
        },
        "momma-award": {
          title: "Momma Aria sai kunniakirjan",
          description:
            "Ceci Educare Oy Finland kunnioitti MommaAriaa ensimmäisenä palkittunaan tunnustuksena hänen merkittävästä työstään osallisuuden edistämiseksi afrikkalaisen diasporan yhteisössä sekä Suomessa että maailmanlaajuisesti.",
        },
        "mboa-tilapia-offer": {
          title: "Tilapialaatikon tarjous Mboa Marketissa",
          description:
            "Tuore tilapia kokonaisena laatikossa vain 17,99 €. Rajoitettu erä Mboa Marketissa Turussa.",
        },
        "mboa-market": {
          title: "Maku kotoa: Mboa Market Turussa",
          description:
            "Mboa Market on Turun afrikkalainen minikauppa, jonka valikoimasta löytyy aitoja raaka-aineita, tuoreita tuotteita, mausteita ja perinteisiä tuotteita.",
        },
        WomensDayCelebration: {
          title: "Kansainvälisen naistenpäivän juhla",
          description:
            "Kokoonnumme paitsi juhlistamaan, kuinka pitkälle olemme päässeet, myös muistuttamaan toisiamme siitä, kuinka voimakkaita jo olemme.",
        },
        "emma-tamankag": {
          title: "Juhlimme Emma Tamankagia",
          description:
            "Emma Tamankag tarjoaa maksutonta terveysneuvontaa maahanmuuttajille Itäkeskuksessa. Hänestä kerrottiin Helsingin Sanomissa maaliskuussa 2026.",
        },
        "chroda-week": {
          title: "CHRODA-viikko 2026: vapaaehtoisia tarvitaan",
          description:
            "HEED Finland etsii vapaaehtoisia kroonisten sairauksien tietoisuusviikolle 7.-12.9.2026 Helsingissä.",
        },
        "turku-award": {
          title:
            "Vuoden 2026 monikulttuurinen ja antirasistinen teko -palkinto",
          description:
            "Turun kaupunki otti vastaan ehdotuksia toimijoiksi, jotka rakentavat aitoa yhteyttä maahanmuuttajien ja paikallisen väestön välille.",
        },
        "yle-article": {
          title: "Ei tarpeeksi suomalainen: kuka saa kuulua joukkoon?",
          description:
            "Ylen podcast-jakso pohtii kieltä, identiteettiä ja sitä, mitä kuuluminen oikeastaan tarkoittaa muuttuvassa Suomessa.",
        },
        openMicEvent: {
          title: "Kansainvälinen Open Mic Youth Night",
          description:
            "Sähköistävä ilta täynnä lahjakkuutta, kulttuuria ja yhteisöllisyyttä, jossa juhlistetaan nuoria taiteilijoita eri puolilta maailmaa.",
        },
        "art-house-newsletter": {
          title: "Mitä Taiteen talossa tapahtuu",
          description:
            "Kesäajan aukioloajat, Tuomiokirkkosillan raitiotiehankkeen infotilaisuus ja tulevat Brinkkalan pihan tapahtumat.",
        },
        JuneteenthFreedomDay: {
          title: "Juneteenth: kansainvälinen vapauden päivä",
          description:
            "Juneteenth muistuttaa päivästä vuonna 1865, jolloin Yhdysvaltojen viimeiset orjuutetut ihmiset kuulivat vihdoin vapaudestaan. Se on päivä, joka kuuluu meille kaikille.",
        },
        "turku-events": {
          title: "Mitä tehdä Turussa ympäri vuoden",
          description:
            "Ruisrockista joulutoriin: Turussa tapahtuu joka kuukausi jotain kaikille.",
        },
        "infofinland-app": {
          title: "Uusi InfoFinland-sovellus: nyt 26 kielellä",
          description:
            "Ilmainen sovellus auttaa tulijoita löytämään luotettavaa tietoa elämästä, oikeuksista ja työnteosta Suomessa.",
        },
        "video-and-petition": {
          title: "Tue sukupuolten tasa-arvoa: UN Women Suomi",
          description:
            "Käy UN Women Suomen sivuilla, vastaa heidän kyselyynsä ja katso vaikuttava video islamista ja tasa-arvosta.",
        },
        ourvision: {
          title: "Ourvision-laulukilpailu: maahanmuuttajien lahjakkuudet esiin",
          description:
            "Helsinkiläinen laulukilpailu antaa maahanmuuttajille näyttämön, ja esiintyjät edustavat kulttuureja Afrikasta, Aasiasta, Lähi-idästä ja muualta.",
        },
      },

      fuuga: {
        label: "Yhteisöraportti · 30. marraskuuta 2026",
        title: "Uusia kansalaisia juhlimassa",
        titleAccent: "Musiikkitalo Fuugassa",
        fiName: "Suomen kansalaisuuden saaneiden ja itsenäisyyden juhla",
        intro1:
          "Maanantaina 30. marraskuuta 2026 EarthAngels of Finland ry osallistui Turun kaupungin Suomen kansalaisuuden saaneiden ja itsenäisyyden juhlaan Musiikkitalo Fuugassa. Kaupunki toi nyt ensimmäistä kertaa yhteen kaksi pitkään jatkunutta perinnettä samaan iltaan: Suomen kansalaisuuden saaneiden juhlan ja monikulttuurisen itsenäisyysjuhlan.",
        intro2:
          "Ilta kertoi kuulumisesta, ja tiimimme oli ylpeä saadessaan olla paikalla. Meillä oli myös kunnia saada yhteiskuva Turun pormestarin Piia Elon kanssa.",
        facts: [
          { label: "Päivämäärä", value: "Maanantai 30. marraskuuta 2026" },
          { label: "Aika", value: "klo 17.00-20.00" },
          {
            label: "Paikka",
            value:
              "Musiikkitalo Fuuga, Ateljee-sali, Itäinen Rantakatu 24, Turku",
          },
          { label: "Järjestäjä", value: "Turun kaupunki" },
        ],
        galleryLabel: "Hetkiä illasta",
        mayorCaption: "Turun pormestari Piia Elon kanssa",
        mayorSub: "EarthAngels of Finlandin tiimi",
        aboutLabel: "Tietoa juhlasta",
        aboutTitle: "Turkulainen perinne, entistä suurempana",
        aboutBody:
          "Turku järjesti Suomen ensimmäisen kansalaisuusjuhlan jo vuonna 2004, ja kaupunki on tervehtinyt uusia kansalaisiaan siitä lähtien. Tämän vuoden ilta jatkoi perinnettä uudessa muodossa yhdistämällä sen monikulttuuriseen itsenäisyysjuhlaan.",
        highlights: [
          {
            title: "Kaksi perinnettä, yksi juhla",
            body: "Kansalaisuusjuhla ja monikulttuurinen itsenäisyysjuhla yhdistyivät ensimmäistä kertaa, ja syntyi yksi yhteinen ilta koko yhteisölle.",
          },
          {
            title: "Vuoden monikulttuurinen ja antirasistinen teko",
            body: "Kaupunki jakoi vuosittaisen palkintonsa illan aikana. Tänä vuonna se meni MLL:n Ystäväksi maahanmuuttajaäidille -toiminnalle, ja se tunnusti arjen työtä monikulttuurisuuden ja yhdenvertaisuuden eteen Turussa.",
          },
          {
            title: "Uusien kansalaisten omat tarinat",
            body: "Uudet kansalaiset kertoivat omasta matkastaan Suomen kansalaisuuteen, mikä muistutti siitä, että jokaisen polku on erilainen ja jokaisen tarina ansaitsee tulla kuulluksi.",
          },
        ],
        closingTitle: "Kuuluminen rakennetaan yhdessä",
        closing1:
          "EarthAngels of Finland on olemassa juhlistaakseen ja tukeakseen ihmisiä, jotka tekevät Suomesta kotinsa. Tällaiset illat näyttävät, miltä se näyttää käytännössä.",
        closing2:
          "Onnittelut kaikille sinä iltana juhlituille, ja kiitos Turun kaupungille yhteisön kokoamisesta.",
        cta: "Katso tulevat tapahtumamme",
        alt: {
          team: "EarthAngels of Finland Suomen kansalaisuuden saaneiden ja itsenäisyyden juhlassa",
          guests:
            "Vieraita Suomen kansalaisuuden saaneiden ja itsenäisyyden juhlassa Musiikkitalo Fuugassa",
          mayor:
            "EarthAngels of Finlandin tiimi Turun pormestari Piia Elon kanssa",
          moment:
            "Hetki Suomen kansalaisuuden saaneiden ja itsenäisyyden juhlasta",
          celebration: "Hetki juhlasta Musiikkitalo Fuugassa",
        },
      },

      fuugaHighlight: {
        label: "Uusimmat uutiset",
        title:
          "Osallistuimme Suomen kansalaisuuden saaneiden ja itsenäisyyden juhlaan",
        body: "EarthAngels of Finland ry osallistui Turun kaupungin juhlaan Musiikkitalo Fuugassa 30.11.2026 ja sai yhteiskuvan Turun pormestari Piia Elon kanssa.",
        cta: "Lue lisää",
        alt: "EarthAngels of Finlandin tiimi Turun pormestari Piia Elon kanssa",
      },

      events: {
        title: "Tapahtumat",
        subtitle:
          'Tule mukaan "Say It Loud" Black History Month -juhlaan helmikuussa 2027',
        tabs: {
          all: "Kaikki",
          upcoming: "Tulevat",
          past: "Menneet",
        },
        libraryStudio: "Turun pääkirjaston studio, Linnankatu 2, 20100 Turku",
        items: {
          "11": {
            title: "Avajaispäivä: Kaikuja ja rytmejä",
            description:
              "Tervetuloa Say It Loud Black History Month 2027 -tapahtuman avajaispäivään, jossa juhlistamme turkulaisia miehiä. Päivänä avataan virallisesti Say Their Names -näyttely ja nostetaan esiin saamelaisten kansallispäivä. Ohjelmassa on rumpuesitys, esityksiä saamelaisilta, romaneilta, afrikkalaisilta, pohjoismaisilta, arabialaisilta, aasialaisilta ja amerikkalaisilta yhteisöiltä, välipalabuffet sekä avoin yleisökeskustelu.",
          },
          "12": {
            title: "Black History: miksi nyt, miksi Suomessa?",
            description:
              "Opetuksellinen yhteisökeskustelu opettajille ja opiskelijoille: miksi Black History nyt, ja miksi Suomessa? Tule oppimaan, kysymään ja jakamaan näkökulmasi avoimessa keskustelussa Turun pääkirjaston studiossa.",
          },
          "13": {
            title: "Ystävänpäivän juhla ja Open Night palaa",
            description:
              "Tule verkostoitumaan, tapaamaan uusia ystäviä ja juhlimaan musiikkia ystävänpäivän juhlassa, jossa Open Night palaa. Vuoden 2026 esiintyjät ovat paikalla tekemässä päivästäsi täydellisen, ja tarjolla on välipalaa.",
          },
          "14": {
            title: "Yhteisökeskustelu: maahanmuutto, hyvät ja huonot puolet",
            description:
              "Yhteisökeskustelu maahanmuutosta Suomessa, jossa tarkastellaan sen hyviä ja huonoja puolia. Kerro, mitä sinulla on mielessä, ja kuule, mitä muut yhteisössä ajattelevat, avoimessa keskustelussa.",
          },
          "15": {
            title: "Elokuvailta",
            description:
              "Tule katsomaan viihdyttävä elokuva yhdessä yhteisön kanssa ja samalla virkistämään mieltäsi uusilla herättävillä ajatuksilla. Rento iltapäivä katsomiseen, pohtimiseen ja yhteyden rakentamiseen.",
          },
          "16": {
            title: "Päätösjuhla: Kaikuja ja rytmejä, Black Tie -palkintogaala",
            location: "Taiteen talon pääsali, Nunnankatu 4, 20700 Turku, Suomi",
            description:
              "Say It Loud Black History Month 2027 -tapahtuman päätösjuhla Taiteen talon pääsalissa. Luvassa on punaisen maton vastaanotto, Say Their Names -näyttelyn katselu Men in Turku -palkintoehdokkaiden kera, gaalaillallinen, palkintojenjako sekä kulttuurijuhla DJ:n, musiikin ja tanssin kera.",
          },
        },
      },

      footer: {
        meetUs: {
          title: "Tutustu",
          about: "Tietoa meistä",
          events: "Tapahtumat",
          contact: "Yhteystiedot",
        },
        getInvolved: {
          title: "Osallistu",
          volunteer: "Vapaaehtoiseksi",
          partner: "Yhteistyökumppaniksi",
          sponsor: "Sponsoroi tapahtuma",
        },
        contact: {
          title: "Ota yhteyttä",
          address: "Nunnankatu 4, Turku, Suomi",
        },
        bottom: {
          copyright: "Earth Angels of Finland. Kaikki oikeudet pidätetään.",
          privacy: "Tietosuojakäytäntö",
          terms: "Käyttöehdot",
        },
      },
    },
  },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("lang") || "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lang", lng);
});

export default i18n;
