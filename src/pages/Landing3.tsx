import { useEffect, useMemo } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
const Landing3 = () => {
  // Basic SEO without extra deps
  useEffect(() => {
    const title = "סדנאות מיינדפולנס לארגונים – פותחים את השנה בנשימה | אפרת אביגד";
    const description = "סדנאות מיינדפולנס עדינות ומדויקות לארגונים – לצוותים, מנהלים ו-HR. התנסות ראשונה בעלות סמלית. אפרת אביגד, מדריכת מיינדפולנס מוסמכת.";

    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    metaDesc.setAttribute('content', description);
    if (!metaDesc.parentNode) document.head.appendChild(metaDesc);

    const canonicalHref = `${window.location.origin}/landing-3`;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalHref);
  }, []);

  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "סדנאות מיינדפולנס לארגונים",
    description:
      "סדנאות מיינדפולנס חווייתיות ומותאמות אישית לצוותים, מנהלים ו-HR. התנסות ראשונה בעלות סמלית.",
    provider: {
      "@type": "Person",
      name: "אפרת אביגד"
    },
    areaServed: {
      "@type": "Country",
      name: "IL"
    },
    offers: {
      "@type": "Offer",
      name: "סדנת התנסות ראשונה",
      priceCurrency: "ILS",
      description: "עלות סמלית לסדנת היכרות ראשונה"
    }
  }), []);

  const scrollToContact = () => {
    document.getElementById('contact-enter')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-sage-light/20 to-trust-blue-light/30" dir="rtl">
      <Navigation />

      <main>
        {/* Hero */}
        <header className="relative py-20 md:py-28 bg-gradient-nature text-right px-4 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: "url('https://mtsykipljmffwqikddle.supabase.co/storage/v1/object/public/generated-images/aa54b909-6c65-4d77-a33b-cd1dcd983010.jpg')" }}
            role="img"
            aria-label="סדנת מיינדפולנס בארגון - תמונת רקע"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-transparent" />
          <div className="relative z-10 max-w-5xl mx-auto">
            <Badge className="mb-5 bg-trust-blue-light text-trust-blue border-0">לאירגונים • צוותים • מנהלים • HR</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-sage-dark">
              פותחים את השנה עם נשימה וחיבור
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              סדנאות מיינדפולנס בגובה הלב – לצוותים, מנהלים ו-HR
            </p>
            <div className="mt-8 flex gap-4 justify-end">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={scrollToContact}>
                דברו איתי
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToContact}>
                קבלו פרטים
              </Button>
            </div>
          </div>
        </header>

        {/* Intro */}
        <section className="py-12 md:py-16 px-4">
          <div className="max-w-5xl mx-auto text-right space-y-4">
            <p className="text-lg leading-relaxed">
              שלום,
              <br />
              אני אפרת אביגד – מדריכת מיינדפולנס מוסמכת, מטפלת תודעתית ומורה ותיקה.
              אני מגיעה אל תוך הארגון – עם סדנאות שמביאות רגע של שקט, הקשבה ובהירות, דווקא בתוך הקצב הגבוה והדרישות של היומיום.
            </p>
            <p className="text-lg leading-relaxed">
              אני אפרת אביגד מורה לחינוך מיוחד בעלת תואר שני ,  מדריכת מיינדפולנס מוסמכת ומטפלת תודעתית
            </p>
          </div>
        </section>

        {/* What I offer */}
        <section className="py-14 bg-gradient-to-r from-sage-light/10 to-trust-blue-light/10">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-sage-dark mb-6">מה אני מציעה?</h2>
              <Card className="bg-gradient-card backdrop-blur-sm border border-sage-light/40">
                <CardContent className="p-6 md:p-8 text-right space-y-4">
                  <p className="text-lg leading-relaxed">
                    סדנאות מיינדפולנס חווייתיות, עדינות ומדויקות, שנבנות בהתאמה אישית לצרכים,
                    האתגרים והאווירה הייחודית של החברה. הסדנאות מתאימות לפעילות רווחה, ימי גיבוש,
                    ריטריטים פנימיים – או פשוט… רגע של נשימה משותפת.
                  </p>
                  <p className="text-lg leading-relaxed">
                    מעבר למפגשים חד-פעמיים, אני מציעה גם סדרות סדנאות תהליכיות, שבהן נבנה יחד תהליך מתמשך של חיזוק מיקוד,
                    וויסות רגשי, תקשורת מקרבת ונוכחות – שמוטמעים בהדרגה בתרבות הארגונית.
                  </p>
                  <div
                    className="mt-6 h-56 md:h-64 rounded-2xl bg-cover bg-center shadow-soft relative"
                    style={{ backgroundImage: "url('https://mtsykipljmffwqikddle.supabase.co/storage/v1/object/public/generated-images/13a4e58f-110b-4d12-a79e-1bdbb3899ebc.jpg')" }}
                    role="img"
                    aria-label="סדנת מיינדפולנס צוותית בחברה - המחשה חזותית"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* What happens in each workshop */}
        <section className="py-14">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-sage-dark mb-6">מה קורה בכל סדנה?</h2>
              <div
                className="mb-6 h-48 md:h-56 rounded-2xl bg-cover bg-center shadow-soft relative"
                style={{ backgroundImage: "url('https://mtsykipljmffwqikddle.supabase.co/storage/v1/object/public/generated-images/58cc41fb-064e-4b9f-89ba-d5489348aec7.jpg')" }}
                role="img"
                aria-label="תמונת המחשה לפעילויות בסדנה"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  "תרגולי נשימה שמרגיעים וממקדים",
                  "כלים פשוטים וישימים להתמודדות עם עומס ומעברים",
                  "דמיון מודרך ומדיטציה להטענת אנרגיה ובהירות",
                  "תרגול תקשורת מקרבת, הקשבה וחיזוק תחושת הביחד",
                  "חוויה שמייצרת גיבוש – דרך נוכחות, הקשבה והלב",
                ].map((text) => (
                  <div key={text} className="bg-gradient-card rounded-xl p-4 border border-border">
                    <p className="leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Activity space */}
        <section className="py-14 bg-gradient-to-l from-sage-light/10 to-warmth-light/10">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-right space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-sage-dark">מרחב הפעילות</h2>
              <p className="text-lg leading-relaxed">
                אין צורך בציוד מיוחד – רק חדר שקט או חלל רגוע שבו אפשר לעצור לרגע. מה שחשוב באמת – זה שיהיה מרחב שמאפשר להרגיש, להתחבר, ולהיות.
              </p>
              <div
                className="mt-6 h-64 md:h-80 rounded-2xl bg-cover bg-center shadow-soft relative"
                style={{ backgroundImage: "url('https://mtsykipljmffwqikddle.supabase.co/storage/v1/object/public/generated-images/783ccca6-3039-4b7d-a250-0e676d21df27.jpg')" }}
                role="img"
                aria-label="מרחב פעילות שקט לרווחת העובדים"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Offer */}
        <section className="py-14">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-right">
              
              <h2 className="text-3xl md:text-4xl font-bold text-sage-dark mb-3">הצעה מיוחדת לתחילת השנה:</h2>
              <Card className="bg-gradient-card backdrop-blur-sm border border-sage-light/40 inline-block">
                <CardContent className="p-6 md:p-8">
                  <Badge className="bg-green-light text-green mb-3">הטבה</Badge>
                  <p className="text-xl font-semibold">סדנת התנסות ראשונה – בעלות סמלית בלבד</p>
                </CardContent>
              </Card>
              
            </div>
          </div>
        </section>

        {/* Closing + Contact */}
        <section className="relative py-14 bg-gradient-to-r from-trust-blue-light/10 to-calm-pink/10" id="contact-enter">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('https://mtsykipljmffwqikddle.supabase.co/storage/v1/object/public/generated-images/1df83d74-effc-4660-9805-d33df401946a.jpg')" }}
            role="img"
            aria-label="תמונת רקע עדינה לסקשן יצירת קשר"
          />
          <div className="relative container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-right space-y-6">
              <p className="text-lg leading-relaxed">
                שנה חדשה זו הזדמנות לעצור לרגע, להקשיב פנימה – ולבחור איך רוצים להרגיש. לפעמים כל מה שצריך זו נשימה אחת שמביאה איתה שינוי שלם.
              </p>
              <Card className="bg-gradient-card backdrop-blur-sm">
                <CardContent className="p-6 md:p-8">
<h3 className="text-2xl font-bold text-sage-dark mb-4">לפרטים, שיחה ותיאום:</h3>
<div className="space-y-4">
  <div className="grid gap-3">
    <div className="flex items-center justify-between md:justify-start gap-3 rounded-xl border border-sage-light/40 bg-background/60 px-4 py-3">
      <Badge className="bg-trust-blue-light text-trust-blue">טלפון</Badge>
      <a
        href="tel:0547361161"
        aria-label="התקשרו ל-054-7361161"
        className="font-medium text-trust-blue hover:underline"
      >
        054-7361161
      </a>
    </div>
    <div className="flex items-center justify-between md:justify-start gap-3 rounded-xl border border-sage-light/40 bg-background/60 px-4 py-3">
      <Badge className="bg-trust-blue-light text-trust-blue">מייל</Badge>
      <a
        href="mailto:efratep@gmail.com"
        aria-label="שלחו מייל ל-efratep@gmail.com"
        className="font-medium text-trust-blue hover:underline break-all"
      >
        efratep@gmail.com
      </a>
    </div>
    <Button asChild variant="secondary" className="w-full">
      <a href="/contact">אפשר גם להשאיר הודעה – ואחזור בשמחה</a>
    </Button>
  </div>
  <p className="text-muted-foreground">זמינה לשיחה קצרה, להתאמה לצורכי הצוות והארגון.</p>
</div>
<p className="mt-6 text-sm text-muted-foreground">בברכה חמה,<br/>אפרת אביגד</p>
                </CardContent>
              </Card>
            </div>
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

export default Landing3;
