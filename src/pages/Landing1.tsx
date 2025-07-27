import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Landing1 = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-hero" dir="rtl">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 -z-10 opacity-30 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=peaceful children sitting in circle nature mindfulness meditation garden soft light golden hour')"
          }}
          role="img"
          aria-label="רקע"
        />
        <div className="absolute inset-0 -z-5 bg-gradient-to-b from-cream/80 via-sage-light/60 to-warmth-light/70"></div>
        <div className="max-w-5xl mx-auto relative z-10 animate-fade-in">
          <div className="bg-gradient-card backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-hero border border-sage-light/30">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-trust-blue-light/30 px-6 py-2 rounded-full text-trust-blue text-sm font-semibold mb-4">
                ✨ מדריכת מוסמכת מכון וינגייט ✨
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-sage-dark to-green bg-clip-text text-transparent mb-6 leading-tight">
              חוג מיינדפולנס לילדים<br />בגובה הלב
            </h1>
            <p className="text-2xl md:text-3xl text-trust-blue font-semibold mb-6">
              לילדים בכיתות ב&apos;–ד&apos; (גילאי 7–10)
            </p>
            <p className="text-xl md:text-2xl text-foreground mb-8 leading-relaxed max-w-4xl mx-auto">
              מרחב רגשי וחווייתי לחיזוק הקשב, הרוגע והביטחון הפנימי
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <div className="bg-sage-light/20 px-4 py-2 rounded-full text-sage-dark font-medium">
                🎯 שיפור קשב וריכוז
              </div>
              <div className="bg-trust-blue-light/20 px-4 py-2 rounded-full text-trust-blue font-medium">
                💪 חיזוק ביטחון עצמי
              </div>
              <div className="bg-warmth-light/30 px-4 py-2 rounded-full text-earth font-medium">
                ❤️ ויסות רגשי
              </div>
            </div>
            
            <Button 
              onClick={scrollToContact}
              size="lg" 
              className="px-12 py-6 text-xl bg-gradient-to-r from-sage to-green hover:from-sage-dark hover:to-green-light shadow-warm hover:shadow-hero transition-all duration-300 transform hover:scale-105"
            >
              הצטרפו לחוג
            </Button>
          </div>
        </div>
      </section>

      {/* Trust & Credibility Section */}
      <section className="bg-gradient-trust py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-sage-dark mb-8 animate-slide-up">
              למה הורים בוחרים בנו?
            </h2>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="bg-gradient-card p-6 rounded-2xl shadow-soft border border-trust-blue-light/40">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-xl font-bold text-sage-dark mb-3">הסמכה מקצועית</h3>
                <p className="text-muted-foreground">מדריכת מיינדפולנס מוסמכת מכון וינגייט + תואר שני בחינוך מיוחד</p>
              </div>
              <div className="bg-gradient-card p-6 rounded-2xl shadow-soft border border-sage-light/40">
                <div className="text-4xl mb-4">👥</div>
                <h3 className="text-xl font-bold text-sage-dark mb-3">קבוצות קטנות</h3>
                <p className="text-muted-foreground">קבוצה קטנה ואינטימית - תשומת לב אישית לכל ילד וילדה</p>
              </div>
              <div className="bg-gradient-card p-6 rounded-2xl shadow-soft border border-warmth-light/40">
                <div className="text-4xl mb-4">📈</div>
                <h3 className="text-xl font-bold text-sage-dark mb-3">ניסיון מוכח</h3>
                <p className="text-muted-foreground">ניסיון רב בהנחיית חוגי מיינדפולנס בבתי ספר עם תוצאות מוכחות</p>
              </div>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-sage-dark mb-12 animate-slide-up">
              נעים להכיר - אפרת אביגד
            </h3>
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <Card className="p-10 bg-gradient-card backdrop-blur-sm shadow-card border-sage-light/40 hover:shadow-warm transition-all duration-300">
                <CardContent className="space-y-8 text-right">
                  <p className="text-xl leading-relaxed text-foreground">
                    שמי <strong className="text-sage-dark text-2xl">אפרת אביגד</strong><br />
                    מורה ותיקה, מדריכת מיינדפולנס מוסמכת ממכון וינגייט ומטפלת תודעתית.
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    אני בעלת <strong className="text-green">תואר שני בחינוך מיוחד</strong>, עם ניסיון רב בעבודה עם ילדים בעלי קשיי ויסות, קשב, ריכוז ורגש.
                    בשנים האחרונות הנחיתי <strong className="text-sage-dark">חוגי מיינדפולנס בבתי ספר</strong> וראיתי מקרוב איך גם ילדים שמתקשים להירגע או להתרכז – מצליחים ללמוד לעצור, לנשום, ולהתחבר לעצמם.
                  </p>
                </CardContent>
              </Card>
              <div 
                className="rounded-2xl overflow-hidden w-full h-80 bg-cover bg-center shadow-warm relative group"
                style={{
                  backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=professional teacher mindfulness instructor children smiling warm classroom environment natural light serene')"
                }}
                role="img"
                aria-label="אפרת אביגד - מדריכת מיינדפולנס"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-sage-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Mindfulness Section */}
      <section className="bg-gradient-warmth py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-sage-dark mb-12 text-center animate-slide-up">
              למה מיינדפולנס – ולמה דווקא עכשיו?
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div 
                className="rounded-2xl overflow-hidden order-2 md:order-1 w-full h-80 bg-cover bg-center shadow-warm relative group"
                style={{
                  backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child breathing deeply calm peaceful nature meditation mindfulness relaxation golden sunlight serene forest')"
                }}
                role="img"
                aria-label="ילד נושם בעמקות ברגיעה"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-green/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <Card className="p-10 order-1 md:order-2 bg-gradient-card backdrop-blur-sm shadow-card border-warmth/40">
                <CardContent className="text-right space-y-8">
                  <p className="text-xl leading-relaxed text-foreground">
                    מאז ה־7 באוקטובר, כולנו – ובעיקר הילדים – חיים בתוך מציאות של <strong className="text-sage-dark">חוסר ודאות, רגישות מתמשכת ועומס רגשי</strong>.
                    גם אם הם לא תמיד מבטאים את זה במילים – זה ניכר בהתנהגות, בקשיים להתרכז, ברגשות חזקים או בתגובות מהירות.
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    <strong className="text-green text-xl">תרגול מיינדפולנס</strong> מעניק לילדים כלים פשוטים ונגישים:
                  </p>
                  <ul className="text-lg space-y-4 list-none">
                    <li className="flex items-center gap-3 text-sage-dark">
                      <span className="w-2 h-2 bg-green rounded-full"></span>
                      להירגע מבפנים
                    </li>
                    <li className="flex items-center gap-3 text-sage-dark">
                      <span className="w-2 h-2 bg-green rounded-full"></span>
                      לשים לב למה שהם מרגישים
                    </li>
                    <li className="flex items-center gap-3 text-sage-dark">
                      <span className="w-2 h-2 bg-green rounded-full"></span>
                      ולבחור תגובה – במקום להגיב באוטומט
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-benefits py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-sage-dark mb-8 text-center animate-slide-up">
              מה החוג נותן?
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              הכלים והכישורים שהילדים רוכשים משפיעים לטובה על כל תחומי החיים
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-right">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green to-sage rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-xl">🎯</span>
                    </div>
                    <h3 className="text-xl font-bold text-sage-dark mb-3">שיפור בקשב ובריכוז</h3>
                    <p className="text-muted-foreground leading-relaxed">פיתוח כישורי למידה ופוקוס להצלחה אקדמית וחברתית</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-right">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-earth to-warmth rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-xl">🧘</span>
                    </div>
                    <h3 className="text-xl font-bold text-sage-dark mb-3">הפחתת תגובות אימפולסיביות</h3>
                    <p className="text-muted-foreground leading-relaxed">כלים לוויסות רגשי והרגעה עצמית בזמן קושי</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-right">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-sage to-green-light rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-xl">💪</span>
                    </div>
                    <h3 className="text-xl font-bold text-sage-dark mb-3">חיזוק הביטחון העצמי</h3>
                    <p className="text-muted-foreground leading-relaxed">בניית שליטה פנימית ואמון בעצמי לכל מצב</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-right">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-warmth to-lavender rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-xl">❤️</span>
                    </div>
                    <h3 className="text-xl font-bold text-sage-dark mb-3">הקשבה לעצמי ולאחר</h3>
                    <p className="text-muted-foreground leading-relaxed">פיתוח יכולות חברתיות ורגשיות לקשרים בריאים</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Section */}
      <section className="bg-gradient-section py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-sage-dark mb-12 animate-slide-up">
              מה קורה בכל מפגש?
            </h2>
            <p className="text-xl mb-16 text-center text-muted-foreground max-w-3xl mx-auto">
              במרחב רגוע ומכיל, הילדים חווים:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-center space-y-6">
                  <div 
                    className="w-20 h-20 mx-auto rounded-xl overflow-hidden bg-cover bg-center shadow-soft group-hover:shadow-warm transition-shadow duration-300"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=peaceful child breathing meditation calm nature')"
                    }}
                    role="img"
                    aria-label="תרגולי נשימה והרפיה"
                  />
                  <h3 className="text-xl font-semibold text-sage-dark">תרגולי נשימה והרפיה</h3>
                </CardContent>
              </Card>

              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-center space-y-6">
                  <div 
                    className="w-20 h-20 mx-auto rounded-xl overflow-hidden bg-cover bg-center shadow-soft group-hover:shadow-warm transition-shadow duration-300"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child drawing art creative expression colors paintbrush')"
                    }}
                    role="img"
                    aria-label="יצירה רגשית"
                  />
                  <h3 className="text-xl font-semibold text-sage-dark">יצירה רגשית</h3>
                </CardContent>
              </Card>

              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-center space-y-6">
                  <div 
                    className="w-20 h-20 mx-auto rounded-xl overflow-hidden bg-cover bg-center shadow-soft group-hover:shadow-warm transition-shadow duration-300"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children mindful movement yoga poses focus attention games')"
                    }}
                    role="img"
                    aria-label="תנועה מודעת ומשחקי קשב"
                  />
                  <h3 className="text-xl font-semibold text-sage-dark">תנועה מודעת ומשחקי קשב</h3>
                </CardContent>
              </Card>

              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-center space-y-6">
                  <div 
                    className="w-20 h-20 mx-auto rounded-xl overflow-hidden bg-cover bg-center shadow-soft group-hover:shadow-warm transition-shadow duration-300"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children talking emotional conversation circle discussion feelings')"
                    }}
                    role="img"
                    aria-label="שיח רגשי בגובה העיניים"
                  />
                  <h3 className="text-xl font-semibold text-sage-dark">שיח רגשי בגובה העיניים</h3>
                </CardContent>
              </Card>

              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-center space-y-6">
                  <div 
                    className="w-20 h-20 mx-auto rounded-xl overflow-hidden bg-cover bg-center shadow-soft group-hover:shadow-warm transition-shadow duration-300"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child imagination guided meditation dreamy clouds fantasy peaceful')"
                    }}
                    role="img"
                    aria-label="תרגולי דמיון מודרך"
                  />
                  <h3 className="text-xl font-semibold text-sage-dark">תרגולי דמיון מודרך</h3>
                </CardContent>
              </Card>

              <Card className="p-8 hover:shadow-warm transition-all duration-300 bg-gradient-card backdrop-blur-sm border-sage-light/40 group hover:scale-105">
                <CardContent className="text-center space-y-6">
                  <div 
                    className="w-20 h-20 mx-auto rounded-xl overflow-hidden bg-cover bg-center shadow-soft group-hover:shadow-warm transition-shadow duration-300"
                    style={{
                      backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child concentration focus attention mindful listening zen')"
                    }}
                    role="img"
                    aria-label="פוקוס והקשבה"
                  />
                  <h3 className="text-xl font-semibold text-sage-dark">פוקוס והקשבה</h3>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Age Group Section */}
      <section className="bg-gradient-warmth py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-sage-dark mb-12 animate-slide-up">
              קבוצת גיל
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <Card className="p-10 bg-gradient-card backdrop-blur-sm shadow-card border-trust-blue-light/40">
                <CardContent className="space-y-6 text-center">
                  <div className="text-4xl mb-4">👨‍👩‍👧‍👦</div>
                  <h3 className="text-2xl font-bold text-sage-dark">גילאי 7–10 | כיתות ב&apos;–ד&apos;</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    הקבוצה קטנה ואינטימית – מקום שבו כל ילד וילדה מרגישים שרואים אותם.
                  </p>
                </CardContent>
              </Card>
              <div 
                className="rounded-2xl overflow-hidden w-full h-80 bg-cover bg-center shadow-warm relative group"
                style={{
                  backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=small group children age 7-10 sitting together mindfulness circle friendship')"
                }}
                role="img"
                aria-label="קבוצת ילדים בגילאי 7-10"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-sage-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-hero py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-sage-light/30 to-warmth-light/30"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-card backdrop-blur-sm rounded-3xl p-10 md:p-16 shadow-hero border border-sage-light/30">
              <p className="text-2xl md:text-3xl mb-10 leading-relaxed text-sage-dark font-medium">
                אני מזמינה אתכם להצטרף לחוג ששם את הילד במרכז – בגובה הלב ובקצב שלו.
              </p>
              <Button 
                onClick={scrollToContact}
                size="lg" 
                className="px-12 py-6 text-xl bg-gradient-to-r from-green to-sage hover:from-green-light hover:to-sage-dark shadow-warm hover:shadow-hero transition-all duration-300 transform hover:scale-105 mb-8"
              >
                הצטרפו עכשיו
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="bg-gradient-section py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-card backdrop-blur-sm rounded-3xl p-10 md:p-12 shadow-card border border-sage-light/30">
              <p className="text-xl mb-6 text-muted-foreground">בברכה,</p>
              <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-sage-dark to-green bg-clip-text text-transparent mb-6">אפרת אביגד</h3>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                מורה | מדריכת מיינדפולנס לילדים ונוער | מטפלת תודעתית<br />
                <strong className="text-sage-dark">בעלת תואר שני בחינוך מיוחד</strong>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  variant="default" 
                  size="lg"
                  onClick={() => window.open('https://wa.me/972547361161', '_blank')}
                  className="px-10 py-5 text-lg bg-gradient-to-r from-green to-sage hover:from-green-light hover:to-sage-dark shadow-warm hover:shadow-hero transition-all duration-300 transform hover:scale-105"
                >
                  💬 יצירת קשר בווטסאפ
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => window.open('mailto:efratep@gmail.com', '_blank')}
                  className="px-10 py-5 text-lg border-2 border-sage hover:bg-sage hover:text-primary-foreground shadow-soft hover:shadow-warm transition-all duration-300 transform hover:scale-105"
                >
                  ✉️ שליחת מייל
                </Button>
              </div>
              
              <div className="mt-8 pt-8 border-t border-sage-light/30">
                <p className="text-muted-foreground">
                  📞 ניתן ליצור קשר בטלפון: 0547-361161
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing1;