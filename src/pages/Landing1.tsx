import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Landing1 = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green/20 to-background" dir="rtl">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center relative">
        <div 
          className="absolute inset-0 -z-10 opacity-20 bg-cover bg-center rounded-lg"
          style={{
            backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=peaceful children sitting in circle nature mindfulness meditation garden')"
          }}
          role="img"
          aria-label="רקע"
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
            חוג מיינדפולנס לילדים – בגובה הלב
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 italic">
            לילדים בכיתות ב'–ד' (גילאי 7–10)
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            מרחב רגשי וחווייתי לחיזוק הקשב, הרוגע והביטחון הפנימי
          </p>
          
          <Button 
            onClick={scrollToContact}
            size="lg" 
            className="px-8 py-4 text-lg"
          >
            הצטרפו לחוג
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
            נעים להכיר
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <Card className="p-8">
              <CardContent className="space-y-6 text-right">
                <p className="text-lg leading-relaxed">
                  שמי <strong>אפרת אביגד</strong><br />
                  מורה ותיקה, מדריכת מיינדפולנס מוסמכת ממכון וינגייט ומטפלת תודעתית.
                </p>
                <p className="text-lg leading-relaxed">
                  אני בעלת <strong>תואר שני בחינוך מיוחד</strong>, עם ניסיון רב בעבודה עם ילדים בעלי קשיי ויסות, קשב, ריכוז ורגש.
                  בשנים האחרונות הנחיתי <strong>חוגי מיינדפולנס בבתי ספר</strong> וראיתי מקרוב איך גם ילדים שמתקשים להירגע או להתרכז – מצליחים ללמוד לעצור, לנשום, ולהתחבר לעצמם.
                </p>
              </CardContent>
            </Card>
            <div 
              className="rounded-lg overflow-hidden w-full h-64 bg-cover bg-center"
              style={{
                backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=professional teacher mindfulness instructor children smiling warm classroom environment')"
              }}
              role="img"
              aria-label="אפרת אביגד - מדריכת מיינדפולנס"
            />
          </div>
        </div>
      </section>

      {/* Why Mindfulness Section */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
              למה מיינדפולנס – ולמה דווקא עכשיו?
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
              <div 
                className="rounded-lg overflow-hidden order-2 md:order-1 w-full h-64 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child breathing deeply calm peaceful nature meditation mindfulness relaxation')"
                }}
                role="img"
                aria-label="ילד נושם בעמקות ברגיעה"
              />
              <Card className="p-8 order-1 md:order-2">
                <CardContent className="text-right space-y-6">
                  <p className="text-lg leading-relaxed">
                    מאז ה־7 באוקטובר, כולנו – ובעיקר הילדים – חיים בתוך מציאות של <strong>חוסר ודאות, רגישות מתמשכת ועומס רגשי</strong>.
                    גם אם הם לא תמיד מבטאים את זה במילים – זה ניכר בהתנהגות, בקשיים להתרכז, ברגשות חזקים או בתגובות מהירות.
                  </p>
                  <p className="text-lg leading-relaxed">
                    <strong>תרגול מיינדפולנס</strong> מעניק לילדים כלים פשוטים ונגישים:
                  </p>
                  <ul className="text-lg space-y-2 list-none">
                    <li>• להירגע מבפנים</li>
                    <li>• לשים לב למה שהם מרגישים</li>
                    <li>• ולבחור תגובה – במקום להגיב באוטומט</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            מה החוג נותן?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="text-right">
                <div>
                  <h3 className="font-semibold mb-2">שיפור בקשב ובריכוז</h3>
                  <p className="text-sm text-muted-foreground">פיתוח כישורי למידה ופוקוס</p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="text-right">
                <div>
                  <h3 className="font-semibold mb-2">הפחתת תגובות אימפולסיביות</h3>
                  <p className="text-sm text-muted-foreground">כלים לוויסות רגשי והרגעה עצמית</p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="text-right">
                <div>
                  <h3 className="font-semibold mb-2">חיזוק הביטחון העצמי</h3>
                  <p className="text-sm text-muted-foreground">השליטה הפנימית והאמון בעצמי</p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="text-right">
                <div>
                  <h3 className="font-semibold mb-2">הקשבה לעצמי ולאחר</h3>
                  <p className="text-sm text-muted-foreground">פיתוח יכולות חברתיות ורגשיות</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What Happens Section */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12">
              מה קורה בכל מפגש?
            </h2>
            <p className="text-lg mb-8 text-center">
              במרחב רגוע ומכיל, הילדים חווים:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="p-6">
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 mx-auto rounded-lg overflow-hidden bg-cover bg-center"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=peaceful child breathing meditation calm nature')"
                    }}
                    role="img"
                    aria-label="תרגולי נשימה והרפיה"
                  />
                  <h3 className="font-semibold">תרגולי נשימה והרפיה</h3>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 mx-auto rounded-lg overflow-hidden bg-cover bg-center"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child drawing art creative expression colors paintbrush')"
                    }}
                    role="img"
                    aria-label="יצירה רגשית"
                  />
                  <h3 className="font-semibold">יצירה רגשית</h3>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 mx-auto rounded-lg overflow-hidden bg-cover bg-center"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children mindful movement yoga poses focus attention games')"
                    }}
                    role="img"
                    aria-label="תנועה מודעת ומשחקי קשב"
                  />
                  <h3 className="font-semibold">תנועה מודעת ומשחקי קשב</h3>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 mx-auto rounded-lg overflow-hidden bg-cover bg-center"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children talking emotional conversation circle discussion feelings')"
                    }}
                    role="img"
                    aria-label="שיח רגשי בגובה העיניים"
                  />
                  <h3 className="font-semibold">שיח רגשי בגובה העיניים</h3>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 mx-auto rounded-lg overflow-hidden bg-cover bg-center"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child imagination guided meditation dreamy clouds fantasy peaceful')"
                    }}
                    role="img"
                    aria-label="תרגולי דמיון מודרך"
                  />
                  <h3 className="font-semibold">תרגולי דמיון מודרך</h3>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 mx-auto rounded-lg overflow-hidden bg-cover bg-center"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child concentration focus attention mindful listening zen')"
                    }}
                    role="img"
                    aria-label="פוקוס והקשבה"
                  />
                  <h3 className="font-semibold">פוקוס והקשבה</h3>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Age Group Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-8">
            קבוצת גיל
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Card className="p-8 bg-yellow-50 border-yellow-200">
              <CardContent className="space-y-4">
                <h3 className="text-xl font-semibold">גילאי 7–10 | כיתות ב'–ד'</h3>
                <p className="text-lg">
                  הקבוצה קטנה ואינטימית – מקום שבו כל ילד וילדה מרגישים שרואים אותם.
                </p>
              </CardContent>
            </Card>
            <div 
              className="rounded-lg overflow-hidden w-full h-48 bg-cover bg-center"
              style={{
                backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=small group children age 7-10 sitting together mindfulness circle friendship')"
              }}
              role="img"
              aria-label="קבוצת ילדים בגילאי 7-10"
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-xl mb-8">
              אני מזמינה אתכם להצטרף לחוג ששם את הילד במרכז – בגובה הלב ובקצב שלו.
            </p>
            <Button 
              onClick={scrollToContact}
              size="lg" 
              className="px-8 py-4 text-lg mb-8"
            >
              הצטרפו עכשיו
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section id="contact-section" className="bg-secondary py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="text-lg mb-4">בברכה,</p>
            <h3 className="text-2xl font-bold text-primary mb-4">אפרת אביגד</h3>
            <p className="text-muted-foreground mb-8">
              מורה | מדריכת מיינדפולנס לילדים ונוער | מטפלת תודעתית<br />
              <strong>בעלת תואר שני בחינוך מיוחד</strong>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="default" 
                size="lg"
                onClick={() => window.open('https://wa.me/972540000000', '_blank')}
                className="px-8 py-4"
              >
                יצירת קשר בווטסאפ
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('mailto:efrat@example.com', '_blank')}
                className="px-8 py-4"
              >
                שליחת מייל
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing1;