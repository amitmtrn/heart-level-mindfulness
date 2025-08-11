import { useEffect, useMemo, useState } from "react";
import Navigation from "@/components/Navigation";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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

  // Image generation via Supabase Edge Function
  const GEN_ENDPOINT = "https://mtsykipljmffwqikddle.supabase.co/functions/v1/generate-image";
  const GEN_TOKEN = "tok_d1a0ca9975d14ece9efc438de28a495e1754825605";

  const [heroUrl, setHeroUrl] = useState<string | null>(null);
  const [activityUrls, setActivityUrls] = useState<string[]>([]);

  const extractImageUrl = (data: any): string | null => {
    if (!data) return null;
    const direct = (data.imageURL || data.imageUrl || data.url || data?.image?.url) as string | undefined;
    if (direct) return direct;
    if (Array.isArray(data)) {
      for (const item of data) {
        const u = (item?.imageURL || item?.url || item?.imageUrl) as string | undefined;
        if (u) return u;
      }
    }
    if (data.data && Array.isArray(data.data)) {
      return extractImageUrl(data.data[0]);
    }
    if (data.images && Array.isArray(data.images) && data.images[0]) {
      return (data.images[0].url as string) || null;
    }
    return null;
  };

  const generateImage = async (prompt: string): Promise<string | null> => {
    const url = `${GEN_ENDPOINT}?token=${GEN_TOKEN}&target=json&tags=&prompt=${encodeURIComponent(prompt)}`;
    const res = await fetch(url, { method: "GET" });
    if (!res.ok) throw new Error("Failed to generate image");
    const json = await res.json();
    return extractImageUrl(json);
  };

  useEffect(() => {
    const run = async () => {
      try {
        const heroPrompt = "mindfulness workshop parents and children, warm soft light, gentle togetherness, nature tones, community center in Israel, candid, ultra high quality";
        const activityPrompts = [
          "parents and kids breathing together mindfulness calm cozy room, soft pastel, warm light, smiling",
          "mindful movement playful family yoga, connection and joy, soft colors, wooden floor",
          "guided imagery calm for parent and child, soothing atmosphere, storytime vibe"
        ];

        const results = await Promise.all([
          generateImage(heroPrompt),
          ...activityPrompts.map((p) => generateImage(p)),
        ]);
        const [hero, ...acts] = results;
        if (hero) setHeroUrl(hero);
        setActivityUrls(acts.filter(Boolean) as string[]);
      } catch (err) {
        console.error("Image generation error", err);
      }
    };
    run();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-sage-light/20 to-trust-blue-light/20" dir="rtl">
      <Navigation />

      <main>
        {/* Hero similar to Landing-2 with generated background */}
        <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
          <div
            className={`absolute inset-0 ${heroUrl ? "opacity-25 bg-cover bg-center" : "opacity-0"}`}
            style={heroUrl ? { backgroundImage: `url('${heroUrl}')` } : undefined}
            role="img"
            aria-label="רקע סדנת הורים וילדים"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-sage-light/40 via-trust-blue-light/30 to-soft-yellow/20"></div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-8 space-y-3">
                <Badge variant="secondary" className="px-6 py-2 bg-trust-blue-light/80 text-trust-blue border-0">חוויית הורים וילדים</Badge>
                <Badge variant="outline" className="px-4 py-1 border-sage bg-sage-light/20 text-sage-dark">קבוצות קטנות ונעימות</Badge>
              </div>

              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                <span className="bg-gradient-to-r from-sage-dark via-trust-blue to-green bg-clip-text text-transparent">מיינדפולנס</span>
                <br />
                <span className="text-3xl md:text-4xl font-semibold text-foreground">בגובה הלב – הורים וילדים</span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground mb-10">סדנה חווייתית שמחברת מאזנת ומרגיעה</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-10 py-6 text-lg bg-gradient-to-r from-sage to-trust-blue hover:from-sage-dark hover:to-trust-blue text-white shadow-hero transition-all duration-300">להרשמה</Button>
                <Button variant="outline" size="lg" className="px-10 py-6 text-lg border-2 border-sage hover:bg-sage hover:text-white transition-all duration-300" asChild>
                  <a href="#details">לפרטים</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Intro and details sections (original content) */}
        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto text-right">
            <header className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-sage-dark">שלום</h2>
              <p className="text-lg leading-relaxed mt-4">
                אני אפרת אביגד מורה לחינוך מיוחד בעלת שני תארים מדריכת מיינדפולנס מוסמכת ומטפלת תודעתית.
                במהלך השנים ליוויתי הורים ילדים ומשפחות ברגעים של שינוי קושי וריפוי.
                היום אני מזמינה אתכם לעצירה קטנה רגע אחד של ביחד נשימה ונוכחות שיכולים לשנות את כל השבוע.
              </p>
            </header>

            <Separator className="my-8" />

            <section>
              <h3 className="text-2xl md:text-3xl font-bold text-sage-dark mb-3">למה דווקא עכשיו</h3>
              <p className="text-lg leading-relaxed">
                התקופה האחרונה העמיסה על כולנו מבוגרים וילדים. המתח שבחוץ מחלחל פנימה והגוף והלב מרגישים אותו.
                לפעמים כל מה שצריך זו נשימה אחת שמחזירה שקט וחיבוק אחד שמרכך את הלב.
              </p>
            </section>

            <Separator className="my-8" />

            <section>
              <h3 className="text-2xl md:text-3xl font-bold text-sage-dark mb-3">מה יחכה לכם בסדנה</h3>
              <ul className="list-disc pr-6 space-y-2 text-lg">
                <li>נשימות עדינות להרגעת הגוף והלב</li>
                <li>תרגולים קצרים לשחרור מתח וכעסים</li>
                <li>משחקי חיבור שמגבירים הקשבה וביטחון</li>
                <li>דמיון מודרך רגוע לילדים ולהורים</li>
                <li>טיפים פרקטיים להורים איך ממשיכים בבית</li>
                <li>והזדמנות להיכרות וגיבוש נעים בין משפחות</li>
              </ul>
            </section>
          </div>
        </section>

        {/* Activities showcase with generated images */}
        <section className="py-16 bg-gradient-to-r from-sage-light/10 to-trust-blue-light/10">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-4xl font-bold text-sage-dark mb-2">מה קורה במפגש?</h2>
                <p className="text-lg text-muted-foreground">רגעים של נשימה, תנועה וחיבור</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {activityUrls.slice(0, 3).map((url, idx) => (
                  <div
                    key={url + idx}
                    className="h-48 rounded-2xl bg-cover bg-center shadow-soft relative group overflow-hidden"
                    style={{ backgroundImage: `url('${url}')` }}
                    role="img"
                    aria-label="תמונת פעילות בסדנה"
                  >
                    <div className="absolute inset-0 bg-sage/10 group-hover:bg-sage/20 transition-all duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Audience + Details */}
        <section className="py-14 px-4" id="details">
          <div className="max-w-5xl mx-auto text-right">
            <section>
              <h3 className="text-2xl md:text-3xl font-bold text-sage-dark mb-3">למי זה מתאים</h3>
              <p className="text-lg leading-relaxed">
                להורים עם ילדים בגילאי גן ויסודי. אין צורך בניסיון קודם. הפעילויות מותאמות לכל ילד; גם אם יש בבית קושי רגשי,
                קושי להירגע או להתרכז – זו יכולה להיות התחלה עדינה לשינוי נעים.
              </p>
            </section>

            <Separator className="my-8" />

            <section>
              <h3 className="text-2xl md:text-3xl font-bold text-sage-dark mb-3">פרטים והרשמה</h3>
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
                <div className="mt-6 flex items-center gap-6 flex-wrap" aria-label="לוגואים של המתנ״ס">
                  <img
                    src="/lovable-uploads/c9a8215c-95de-4197-92cd-52f175e6166f.png"
                    alt="לוגו מרכז קהילתי בית דגן"
                    title="מרכז קהילתי בית דגן"
                    loading="lazy"
                    decoding="async"
                    className="h-10 md:h-12 w-auto object-contain"
                  />
                  <img
                    src="/lovable-uploads/bd15ac2c-7a3a-4c91-9142-c86ccc83d122.png"
                    alt="לוגו החברה למתנ״סים"
                    title="החברה למתנ״סים"
                    loading="lazy"
                    decoding="async"
                    className="h-10 md:h-12 w-auto object-contain"
                  />
                  <img
                    src="/lovable-uploads/c36c8803-94ab-4785-8335-d7f3f348376d.png"
                    alt="סמל מועצה בית דגן"
                    title="בית דגן"
                    loading="lazy"
                    decoding="async"
                    className="h-10 md:h-12 w-auto object-contain"
                  />
                </div>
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
