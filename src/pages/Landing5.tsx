import { useEffect, useMemo, useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const Landing5 = () => {
  // Image generation state
  const [heroImage, setHeroImage] = useState<string>("");
  const [introImage, setIntroImage] = useState<string>("");
  const [activitiesImages, setActivitiesImages] = useState<string[]>([]);
  const [environmentImage, setEnvironmentImage] = useState<string>("");

  // Image generation service
  const generateImage = async (prompt: string, tags: string): Promise<string> => {
    try {
      const encodedPrompt = encodeURIComponent(prompt);
      const encodedTags = encodeURIComponent(tags);
      const url = `https://mtsykipljmffwqikddle.supabase.co/functions/v1/generate-image?token=tok_d1a0ca9975d14ece9efc438de28a495e1754825605&tags=${encodedTags}&trans=0&target=json&prompt=${encodedPrompt}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      // Extract imageUrl from response
      return data.imageUrl || data.imageURL || data.url || "";
    } catch (error) {
      console.error("Image generation failed:", error);
      return "";
    }
  };

  // Generate images on component mount
  useEffect(() => {
    const generateAllImages = async () => {
      try {
        // Hero image - peaceful parent with baby
        const heroPrompt = "Warm intimate moment between parent and sleeping baby, soft natural lighting from window, cozy nursery setting, gentle pastel tones, peaceful atmosphere, cinematic composition, shallow depth of field, maternal bonding, serene mood, soft textures, ultra high quality";
        const heroResult = await generateImage(heroPrompt, "landing5,hero,parent-baby");
        setHeroImage(heroResult);

        // Intro section image - mindful parenting
        const introPrompt = "Parent practicing mindful breathing while holding baby, serene indoor environment, warm golden hour lighting, soft focus background, comfortable seating area, plants and natural elements, calming color palette with warm yellows and soft greens, professional photography style, ultra high quality";
        const introResult = await generateImage(introPrompt, "landing5,intro,mindfulness");
        setIntroImage(introResult);

        // Activities images
        const activityPrompts = [
          "Group of parents with babies in mindfulness circle, sitting on soft mats, gentle natural lighting, community center setting, warm atmosphere, diverse families, breathing exercise demonstration, soft pastel color scheme, candid lifestyle photography, ultra high quality",
          "Parent and baby practicing gentle yoga poses together on soft mat, peaceful studio environment, natural morning light streaming through windows, bonding through movement, serene expressions, warm earth tones, lifestyle photography, intimate moment, ultra high quality",
          "Parents writing in journals while babies play nearby, mindful reflection time, cozy workshop space with natural lighting, wooden floors, plants, calm atmosphere, documentary style photography, warm color palette, ultra high quality"
        ];

        const activityResults = await Promise.all(
          activityPrompts.map((prompt, index) => 
            generateImage(prompt, `landing5,activities,workshop-${index + 1}`)
          )
        );
        setActivitiesImages(activityResults);

        // Environment image - workshop space
        const environmentPrompt = "Peaceful workshop room setup for parent-baby mindfulness class, soft mats arranged in circle, natural lighting from large windows, plants and calming decor, warm wood floors, comfortable seating areas, serene atmosphere, interior design photography, warm neutral color palette, ultra high quality";
        const environmentResult = await generateImage(environmentPrompt, "landing5,environment,workshop-space");
        setEnvironmentImage(environmentResult);

      } catch (error) {
        console.error("Failed to generate images:", error);
      }
    };

    generateAllImages();
  }, []);

  // Basic SEO
  useEffect(() => {
    const title = "סדנת מיינדפולנס להורים ותינוקות - כלים לוויסות וחיבור | אפרת אביגד";
    const description = "סדנת מיינדפולנס מיוחדת להורים לתינוקות - כלים לוויסות רגשי, הרגעה עצמית, חיבור עמוק עם התינוק ותמיכה קהילתית. אפרת אביגד, מדריכת מיינדפולנס מוסמכת.";

    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    metaDesc.setAttribute('content', description);
    if (!metaDesc.parentNode) document.head.appendChild(metaDesc);

    const canonicalHref = `${window.location.origin}/landing-5`;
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
    name: "סדנת מיינדפולנס להורים ותינוקות",
    description: "סדנה מיוחדת להורים לתינוקות בחודשים הראשונים - כלים לוויסות רגשי, הרגעה עצמית וחיבור עמוק עם התינוק",
    provider: {
      "@type": "Person",
      name: "אפרת אביגד"
    },
    areaServed: {
      "@type": "Country", 
      name: "IL"
    },
    audience: {
      "@type": "Audience",
      audienceType: "הורים לתינוקות"
    }
  }), []);

  const scrollToContact = () => {
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-soft-yellow/10 to-warmth-light/20" dir="rtl">
      <Navigation />

      <main>
        {/* Hero */}
        <header className="relative py-20 md:py-28 bg-gradient-to-br from-warmth-light/30 via-soft-yellow/20 to-calm-pink/30 text-right px-4 overflow-hidden">
          {heroImage && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25"
              style={{ backgroundImage: `url('${heroImage}')` }}
              role="img"
              aria-label="הורה ותינוק ברגע שקט ומיינדפול"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-transparent" />
          <div className="relative z-10 max-w-5xl mx-auto">
            <Badge className="mb-5 bg-warmth-light text-warmth border-0">להורים ותינוקות • חודשים ראשונים</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-sage-dark">
              סדנת מיינדפולנס להורים ותינוקות
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              כלים לוויסות, הרגעה וחיבור עמוק עם התינוק
            </p>
            <div className="mt-8 flex gap-4 justify-end">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={scrollToContact}>
                להרשמה ופרטים
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToContact}>
                צרו קשר
              </Button>
            </div>
          </div>
        </header>

        {/* Intro */}
        <section className="py-12 md:py-16 px-4">
          <div className="max-w-5xl mx-auto text-right space-y-6">
            {introImage && (
              <div
                className="h-64 md:h-80 rounded-2xl bg-cover bg-center shadow-soft relative mb-8"
                style={{ backgroundImage: `url('${introImage}')` }}
                role="img"
                aria-label="הורה מתרגל מיינדפולנס עם תינוק"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent rounded-2xl" />
              </div>
            )}
            <p className="text-lg leading-relaxed">
              להיות הורה לתינוק קטן זו אהבה ענקית שמביאה איתה גם עייפות, עומס ורגעים לא פשוטים.
            </p>
            <p className="text-lg leading-relaxed">
              כשהורה מצליח לווסת את עצמו – התינוק מרגיש בטוח, נרגע, ולומד בהדרגה להרגיע את עצמו.
              החוסן הבריאותי והנפשי של שניכם מתחזק, ואתם מגדלים תינוק רגוע ובריא יותר, בתוך בית שיש בו יותר יציבות ושקט.
            </p>
            <Card className="bg-gradient-card backdrop-blur-sm border border-warmth-light/40 mt-8">
              <CardContent className="p-6 md:p-8">
                <p className="text-lg leading-relaxed font-medium">
                  הסדנה נבנתה במיוחד בשבילכם – הורים לתינוקות בחודשים הראשונים - כדי שתוכלו לעצור לרגע, לנשום, לקבל כלים פשוטים וישימים ולבנות קשר עמוק עם התינוק מתוך נוכחות ואהבה.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="my-8" />

        {/* מה מחכה לכם בסדנה */}
        <section className="py-14 bg-gradient-to-r from-warmth-light/10 to-soft-yellow/10">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-sage-dark mb-8 text-right">מה מחכה לכם בסדנה</h2>
              
              {/* Activities images showcase */}
              {activitiesImages.length > 0 && (
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {activitiesImages.map((imageUrl, index) => (
                    imageUrl && (
                      <div
                        key={index}
                        className="h-48 rounded-xl bg-cover bg-center shadow-soft relative group overflow-hidden"
                        style={{ backgroundImage: `url('${imageUrl}')` }}
                        role="img"
                        aria-label={`פעילות סדנה ${index + 1}`}
                      >
                        <div className="absolute inset-0 bg-sage/10 group-hover:bg-sage/20 transition-all duration-300" />
                      </div>
                    )
                  ))}
                </div>
              )}
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "ויסות רגשי",
                    description: "כלים להרגעה עצמית שלכם ושל התינוק, להפחתת מתח ושחרור עומס יומיומי"
                  },
                  {
                    title: "תחושת מסוגלות הורית", 
                    description: "ביטחון שאתם יודעים מה לעשות גם ברגעי בכי, עייפות או בלבול"
                  },
                  {
                    title: "כלים פרקטיים מהיום הראשון",
                    description: "תרגולי נשימה, כתיבה מונחית ומדיטציות עדינות שתוכלו ליישם בבית"
                  },
                  {
                    title: "חיבור עמוק עם התינוק",
                    description: "דרך נוכחות, מגע מודע והקשבה שקטה שמייצרים ביטחון ואמון"
                  },
                  {
                    title: "תמיכה קהילתית",
                    description: "תרגול משותף, שיתוף חוויות והרגשה שאתם חלק מקבוצה חמה של הורים"
                  }
                ].map((item, index) => (
                  <Card key={index} className="bg-gradient-card backdrop-blur-sm border border-border">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-3 text-sage-dark">{item.title}</h3>
                      <p className="leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Separator className="my-8" />

        {/* למי זה מתאים */}
        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto text-right">
            <h2 className="text-3xl md:text-4xl font-bold text-sage-dark mb-6">למי זה מתאים?</h2>
            
            {environmentImage && (
              <div
                className="h-56 md:h-72 rounded-2xl bg-cover bg-center shadow-soft relative mb-8"
                style={{ backgroundImage: `url('${environmentImage}')` }}
                role="img"
                aria-label="חלל הסדנה - סביבה שקטה ורגועה"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-2xl" />
                <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm rounded-lg px-3 py-2">
                  <p className="text-sm font-medium">חלל הסדנה - סביבה שקטה ובטוחה</p>
                </div>
              </div>
            )}
            
            <div className="space-y-4">
              <Card className="bg-gradient-card backdrop-blur-sm border border-warmth-light/40">
                <CardContent className="p-6">
                  <ul className="space-y-3 text-lg">
                    <li className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-warmth-light text-warmth">✓</Badge>
                      להורים לתינוקות עד גיל מספר חודשים
                    </li>
                    <li className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-warmth-light text-warmth">✓</Badge>
                      למי שמרגיש עייפות, עומס או חוסר שקט ורוצה להכניס יותר רוגע לבית
                    </li>
                    <li className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-warmth-light text-warmth">✓</Badge>
                      לכל הורה שרוצה להעניק לתינוק שלו בסיס של ביטחון, בריאות וחוסן נפשי
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="relative py-14 bg-gradient-to-r from-trust-blue-light/10 to-calm-pink/10" id="contact-section">
          <div className="relative container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-right space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-sage-dark mb-6">פרטים נוספים והרשמה</h2>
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
                    <p className="text-muted-foreground">זמינה לשיחה קצרה, להתאמה אישית ולכל שאלה על הסדנה.</p>
                  </div>
                  <p className="mt-6 text-sm text-muted-foreground">
                    בברכה חמה,<br/>
                    אפרת אביגד<br/>
                    <span className="text-xs">מדריכת מיינדפולנס מוסמכת ומטפלת תודעתית</span>
                  </p>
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

export default Landing5;