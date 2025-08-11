import { useEffect, useMemo } from "react";
import Navigation from "@/components/Navigation";
import { Separator } from "@/components/ui/separator";

const Landing4 = () => {
  // Basic SEO without extra deps
  useEffect(() => {
    const title = "מיינדפולנס בגובה הלב – הורים וילדים | אפרת אביגד";
    const description = "סדנת מיינדפולנס חווייתית להורים וילדים: נשימות, תרגולי וויסות, משחקי חיבור ודמיון מודרך. יום שני 8.9.2025 17:30, מתנ״ס בית דגן. הרשמה מראש.";

    document.title = title;

    const metaDesc =
      document.querySelector('meta[name="description"]') || document.createElement("meta");
    metaDesc.setAttribute("name", "description");
    metaDesc.setAttribute("content", description);
    if (!metaDesc.parentNode) document.head.appendChild(metaDesc);

    const canonicalHref = `${window.location.origin}/landing-4`;
    let canonicalLink = document.querySelector("link[rel=\"canonical\"]") as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalHref);
  }, []);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Event",
      name: "מיינדפולנס בגובה הלב – הורים וילדים",
      description:
        "סדנה חווייתית שמחברת, מאזנת ומרגיעה – להורים וילדים. נשימות, תרגולי וויסות, משחקי חיבור ודמיון מודרך.",
      startDate: "2025-09-08T17:30:00+03:00",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: {
        "@type": "Place",
        name: "מתנ״ס בית דגן",
        address: {
          "@type": "PostalAddress",
          addressLocality: "בית דגן",
          addressCountry: "IL",
        },
      },
      organizer: {
        "@type": "Person",
        name: "אפרת אביגד",
      },
    }),
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-sage-light/20 to-trust-blue-light/20" dir="rtl">
      <Navigation />

      <main>
        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto text-right">
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-extrabold text-sage-dark">
                מיינדפולנס בגובה הלב – הורים וילדים
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mt-2">
                סדנה חווייתית שמחברת מאזנת ומרגיעה
              </p>
            </header>

            <Separator className="my-8" />

            <section className="space-y-4">
              <p className="text-lg leading-relaxed">
                שלום,
                <br />
                אני אפרת אביגד מורה לחינוך מיוחד בעלת שני תארים מדריכת מיינדפולנס מוסמכת ומטפלת תודעתית.
                במהלך השנים ליוויתי הורים ילדים ומשפחות ברגעים של שינוי קושי וריפוי.
                היום אני מזמינה אתכם לעצירה קטנה רגע אחד של ביחד נשימה ונוכחות שיכולים לשנות את כל השבוע.
              </p>
            </section>

            <Separator className="my-8" />

            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-sage-dark mb-3">למה דווקא עכשיו</h2>
              <p className="text-lg leading-relaxed">
                התקופה האחרונה העמיסה על כולנו מבוגרים וילדים.
                המתח שבחוץ מחלחל פנימה והגוף והלב מרגישים אותו.
                לפעמים כל מה שצריך זו נשימה אחת שמחזירה שקט וחיבוק אחד שמרכך את הלב.
              </p>
            </section>

            <Separator className="my-8" />

            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-sage-dark mb-3">מה יחכה לכם בסדנה</h2>
              <ul className="list-disc pr-6 space-y-2 text-lg">
                <li>נשימות עדינות להרגעת הגוף והלב</li>
                <li>תרגולים קצרים לשחרור מתח וכעסים</li>
                <li>משחקי חיבור שמגבירים הקשבה וביטחון</li>
                <li>דמיון מודרך רגוע לילדים ולהורים</li>
                <li>טיפים פרקטיים להורים איך ממשיכים בבית</li>
                <li>והזדמנות להיכרות וגיבוש נעים בין משפחות</li>
              </ul>
            </section>

            <Separator className="my-8" />

            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-sage-dark mb-3">למי זה מתאים</h2>
              <p className="text-lg leading-relaxed">
                להורים עם ילדים בגילאי גן ויסודי. אין צורך בניסיון קודם.
                הפעילויות מותאמות לכל ילד; גם אם יש בבית קושי רגשי, קושי להירגע או להתרכז – זו יכולה להיות התחלה עדינה לשינוי נעים.
              </p>
            </section>

            <Separator className="my-8" />

            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-sage-dark mb-3">פרטים והרשמה</h2>
              <div className="space-y-2 text-lg">
                <p>יום שני 8.9.2025 בשעה 17:30</p>
                <p>במתנ״ס בית דגן</p>
                <p>עלות סמלית • הרשמה מראש בלבד</p>
                <p className="mt-3">
                  <span className="font-medium">📍 להרשמה: </span>
                  מתנ״ס בית דגן
                  {" "}
                  <a href="tel:039604360" className="text-trust-blue hover:underline" aria-label="התקשרו למתנ״ס בית דגן 03-9604360">
                    03-9604360
                  </a>
                  {" "}
                  או באתר המתנ״ס
                </p>
              </div>
            </section>

            <Separator className="my-10" />

            <p className="text-lg">מוזמנים באהבה 🌿<br/>רגע קטן של חיבור שיכול להישאר אתכם הרבה אחרי שייגמר</p>
          </div>
        </section>
      </main>

      {/* Structured data */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
};

export default Landing4;
