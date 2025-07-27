import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, Users, Phone, Mail, CheckCircle } from "lucide-react";

const Landing2 = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-sage-light/20 to-trust-blue-light/30" dir="rtl">
      {/* Modern Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=modern peaceful children mindfulness meditation bright colorful engaging environment')"
          }}
          role="img"
          aria-label="רקע מודרני"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sage-light/40 via-trust-blue-light/30 to-soft-yellow/20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 space-y-4">
              <Badge variant="secondary" className="px-6 py-2 text-lg bg-trust-blue-light/80 text-trust-blue border-0">
                <Star className="w-4 h-4 ml-2" />
                מדריכת מוסמכת מכון וינגייט
              </Badge>
              <Badge variant="outline" className="px-4 py-1 border-sage bg-sage-light/20 text-sage-dark">
                קבוצות קטנות ואישיות
              </Badge>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
              <span className="bg-gradient-to-r from-sage-dark via-trust-blue to-green bg-clip-text text-transparent">
                מיינדפולנס
              </span>
              <br />
              <span className="text-4xl md:text-5xl font-semibold text-foreground">
                לילדים בגובה הלב
              </span>
            </h1>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
              <div className="bg-gradient-card/80 backdrop-blur-sm p-6 rounded-2xl border border-sage-light/50">
                <div className="text-3xl mb-2">🎯</div>
                <p className="text-sage-dark font-semibold">שיפור קשב</p>
              </div>
              <div className="bg-gradient-card/80 backdrop-blur-sm p-6 rounded-2xl border border-trust-blue-light/50">
                <div className="text-3xl mb-2">💪</div>
                <p className="text-trust-blue font-semibold">ביטחון עצמי</p>
              </div>
              <div className="bg-gradient-card/80 backdrop-blur-sm p-6 rounded-2xl border border-warmth-light/50">
                <div className="text-3xl mb-2">❤️</div>
                <p className="text-earth font-semibold">ויסות רגשי</p>
              </div>
            </div>
            
            <p className="text-2xl text-muted-foreground mb-10 leading-relaxed">
              גילאי 7-10 | כיתות ב'-ד' | מרחב בטוח לחיזוק הביטחון והרוגע
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={scrollToContact}
                size="lg" 
                className="px-10 py-6 text-xl bg-gradient-to-r from-sage to-trust-blue hover:from-sage-dark hover:to-trust-blue text-white shadow-hero hover:shadow-warm transition-all duration-300 transform hover:scale-105"
              >
                הצטרפו עכשיו
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={scrollToContact}
                className="px-10 py-6 text-xl border-2 border-sage hover:bg-sage hover:text-white transition-all duration-300"
              >
                למידע נוסף
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor Card Section */}
      <section className="py-20 bg-gradient-to-r from-sage-light/10 to-trust-blue-light/10">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-sage-dark mb-6">המדריכה שלכם</h2>
              <p className="text-xl text-muted-foreground">ניסיון מוכח וקשר אמיתי עם ילדים</p>
            </div>
            
            <Card className="overflow-hidden shadow-hero border-0 bg-gradient-card backdrop-blur-sm">
              <div className="grid md:grid-cols-2 gap-0">
                <div 
                  className="h-80 md:h-full bg-cover bg-center relative"
                  style={{
                    backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=professional warm female teacher mindfulness instructor smiling confident gentle children education')"
                  }}
                  role="img"
                  aria-label="אפרת אביגד - מדריכת מיינדפולנס"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-sage-dark/30 to-transparent"></div>
                </div>
                
                <CardContent className="p-10 text-right space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold text-sage-dark">אפרת אביגד</h3>
                    <div className="flex flex-wrap gap-2 justify-end">
                      <Badge className="bg-trust-blue-light text-trust-blue">מדריכת מוסמכת</Badge>
                      <Badge className="bg-green-light text-green">תואר שני</Badge>
                      <Badge className="bg-sage-light text-sage-dark">מטפלת תודעתית</Badge>
                    </div>
                  </div>
                  
                  <p className="text-lg leading-relaxed text-foreground">
                    מורה ותיקה, מדריכת מיינדפולנס מוסמכת ממכון וינגייט ומטפלת תודעתית.
                    בעלת תואר שני בחינוך מיוחד עם ניסיון רב בעבודה עם ילדים בעלי קשיי ויסות, קשב וריכוז.
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sage-dark">
                      <CheckCircle className="w-5 h-5 text-green" />
                      <span>הנחיית חוגי מיינדפולנס בבתי ספר</span>
                    </div>
                    <div className="flex items-center gap-3 text-sage-dark">
                      <CheckCircle className="w-5 h-5 text-green" />
                      <span>התמחות בחינוך מיוחד</span>
                    </div>
                    <div className="flex items-center gap-3 text-sage-dark">
                      <CheckCircle className="w-5 h-5 text-green" />
                      <span>ניסיון מוכח עם ילדים בקשיי ויסות רגשי</span>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section className="py-20 bg-gradient-to-bl from-warm th-light/20 to-calm-pink/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-sage-dark mb-6">למה דווקא עכשיו?</h2>
              <p className="text-2xl text-muted-foreground">מציאות חדשה מחייבת כלים חדשים</p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <Card className="p-8 bg-gradient-card backdrop-blur-sm shadow-warm border border-warmth-light/50 h-full">
                <CardContent className="text-right space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Heart className="w-8 h-8 text-sage" />
                    <h3 className="text-2xl font-bold text-sage-dark">המציאות שלנו היום</h3>
                  </div>
                  
                  <p className="text-lg leading-relaxed text-foreground">
                    מאז ה־7 באוקטובר, כולנו – ובעיקר הילדים – חיים בתוך מציאות של 
                    <strong className="text-sage-dark"> חוסר ודאות, רגישות מתמשכת ועומס רגשי</strong>.
                  </p>
                  
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    גם אם הם לא תמיד מבטאים את זה במילים – זה ניכר בהתנהגות, 
                    בקשיים להתרכז, ברגשות חזקים או בתגובות מהירות.
                  </p>
                  
                  <div className="bg-sage-light/20 p-4 rounded-xl">
                    <h4 className="font-bold text-green mb-3">תרגול מיינדפולנס מעניק:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green rounded-full"></div>
                        <span>כלים להירגע מבפנים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green rounded-full"></div>
                        <span>מודעות לרגשות</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green rounded-full"></div>
                        <span>בחירה במקום תגובה אוטומטית</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
              
              <div 
                className="rounded-3xl overflow-hidden h-96 bg-cover bg-center shadow-hero relative group"
                style={{
                  backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child meditating peacefully calm serene nature environment breathing mindfulness')"
                }}
                role="img"
                aria-label="ילד במדיטציה שלווה"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-sage/20 to-transparent group-hover:from-sage/30 transition-all duration-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-gradient-benefits">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-sage-dark mb-6">התוצאות שתראו</h2>
              <p className="text-2xl text-muted-foreground">שינויים ניכרים תוך מספר שבועות</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 text-center hover:shadow-warm transition-all duration-300 hover:scale-105 bg-gradient-card backdrop-blur-sm border border-sage-light/40">
                <CardContent>
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green to-sage rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl text-white">🎯</span>
                  </div>
                  <h3 className="font-bold text-sage-dark mb-2">קשב משופר</h3>
                  <p className="text-sm text-muted-foreground">יכולת ריכוז טובה יותר בלימודים</p>
                </CardContent>
              </Card>
              
              <Card className="p-6 text-center hover:shadow-warm transition-all duration-300 hover:scale-105 bg-gradient-card backdrop-blur-sm border border-trust-blue-light/40">
                <CardContent>
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-trust-blue to-sage rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl text-white">🧘</span>
                  </div>
                  <h3 className="font-bold text-sage-dark mb-2">רוגע פנימי</h3>
                  <p className="text-sm text-muted-foreground">פחות מתח וחרדות יומיומיות</p>
                </CardContent>
              </Card>
              
              <Card className="p-6 text-center hover:shadow-warm transition-all duration-300 hover:scale-105 bg-gradient-card backdrop-blur-sm border border-warmth-light/40">
                <CardContent>
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-earth to-warmth rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl text-white">💪</span>
                  </div>
                  <h3 className="font-bold text-sage-dark mb-2">ביטחון עצמי</h3>
                  <p className="text-sm text-muted-foreground">יותר אומץ ופחות פחדים</p>
                </CardContent>
              </Card>
              
              <Card className="p-6 text-center hover:shadow-warm transition-all duration-300 hover:scale-105 bg-gradient-card backdrop-blur-sm border border-calm-pink/60">
                <CardContent>
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-warmth to-lavender rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl text-white">❤️</span>
                  </div>
                  <h3 className="font-bold text-sage-dark mb-2">יחסים טובים</h3>
                  <p className="text-sm text-muted-foreground">חברויות וקשר משפחתי משופר</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Showcase */}
      <section className="py-20 bg-gradient-to-r from-sage-light/10 to-trust-blue-light/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-sage-dark mb-6">מה קורה במפגשים?</h2>
              <p className="text-2xl text-muted-foreground">חוויות מגוונות ומעשירות</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-6">
                <div 
                  className="h-48 rounded-2xl bg-cover bg-center shadow-soft relative group overflow-hidden"
                  style={{
                    backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children breathing exercises meditation peaceful calm nature')"
                  }}
                  role="img"
                  aria-label="תרגולי נשימה"
                >
                  <div className="absolute inset-0 bg-sage/20 group-hover:bg-sage/30 transition-all duration-300"></div>
                  <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-sage-dark">
                    תרגולי נשימה
                  </div>
                </div>
                
                <div 
                  className="h-48 rounded-2xl bg-cover bg-center shadow-soft relative group overflow-hidden"
                  style={{
                    backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children art creative expression drawing mindful art therapy')"
                  }}
                  role="img"
                  aria-label="יצירה רגשית"
                >
                  <div className="absolute inset-0 bg-trust-blue/20 group-hover:bg-trust-blue/30 transition-all duration-300"></div>
                  <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-trust-blue">
                    יצירה רגשית
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div 
                  className="h-48 rounded-2xl bg-cover bg-center shadow-soft relative group overflow-hidden"
                  style={{
                    backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children mindful movement yoga poses gentle exercises focus')"
                  }}
                  role="img"
                  aria-label="תנועה מודעת"
                >
                  <div className="absolute inset-0 bg-green/20 group-hover:bg-green/30 transition-all duration-300"></div>
                  <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-green">
                    תנועה מודעת
                  </div>
                </div>
                
                <div 
                  className="h-48 rounded-2xl bg-cover bg-center shadow-soft relative group overflow-hidden"
                  style={{
                    backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children group discussion emotional conversation circle feelings')"
                  }}
                  role="img"
                  aria-label="שיח רגשי"
                >
                  <div className="absolute inset-0 bg-earth/20 group-hover:bg-earth/30 transition-all duration-300"></div>
                  <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-earth">
                    שיח רגשי
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div 
                  className="h-48 rounded-2xl bg-cover bg-center shadow-soft relative group overflow-hidden"
                  style={{
                    backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=child imagination guided meditation dreamy peaceful visualization')"
                  }}
                  role="img"
                  aria-label="דמיון מודרך"
                >
                  <div className="absolute inset-0 bg-lavender/40 group-hover:bg-lavender/50 transition-all duration-300"></div>
                  <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-sage-dark">
                    דמיון מודרך
                  </div>
                </div>
                
                <div 
                  className="h-48 rounded-2xl bg-cover bg-center shadow-soft relative group overflow-hidden"
                  style={{
                    backgroundImage: "url('https://generate.plaiceholder.com?token=pk_live_1753635570043_glyaj4rz2uw&prompt=children focused attention mindful listening concentration exercises')"
                  }}
                  role="img"
                  aria-label="משחקי קשב"
                >
                  <div className="absolute inset-0 bg-warmth/30 group-hover:bg-warmth/40 transition-all duration-300"></div>
                  <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-earth">
                    משחקי קשב
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Age Group & CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="p-12 bg-gradient-card backdrop-blur-sm shadow-hero border border-sage-light/30">
              <CardContent className="space-y-8">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <Users className="w-12 h-12 text-sage" />
                  <div>
                    <h2 className="text-3xl font-bold text-sage-dark">קבוצות קטנות ואינטימיות</h2>
                    <p className="text-xl text-trust-blue">גילאי 7-10 | כיתות ב'-ד'</p>
                  </div>
                </div>
                
                <p className="text-2xl text-foreground leading-relaxed">
                  אני מזמינה אתכם להצטרף לחוג ששם את הילד במרכז –<br />
                  <strong className="text-sage-dark">בגובה הלב ובקצב שלו</strong>
                </p>
                
                <Button 
                  onClick={scrollToContact}
                  size="lg" 
                  className="px-12 py-6 text-xl bg-gradient-to-r from-sage to-trust-blue hover:from-sage-dark hover:to-trust-blue text-white shadow-hero hover:shadow-warm transition-all duration-300 transform hover:scale-105"
                >
                  בואו נתחיל את המסע
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Modern Contact Section */}
      <section id="contact-section" className="py-20 bg-gradient-to-br from-sage-light/20 to-trust-blue-light/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden shadow-hero border-0 bg-gradient-card backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-4xl font-bold bg-gradient-to-r from-sage-dark to-trust-blue bg-clip-text text-transparent mb-4">
                      אפרת אביגד
                    </h3>
                    <p className="text-lg text-muted-foreground">
                      מורה | מדריכת מיינדפולנס לילדים ונוער | מטפלת תודעתית<br />
                      <strong className="text-sage-dark">בעלת תואר שני בחינוך מיוחד</strong>
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Button 
                      size="lg"
                      onClick={() => window.open('https://wa.me/972547361161', '_blank')}
                      className="px-8 py-4 bg-gradient-to-r from-green to-sage hover:from-green-light hover:to-sage-dark text-white shadow-warm hover:shadow-hero transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
                    >
                      <Phone className="w-5 h-5" />
                      ווטסאפ: 0547-361161
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg"
                      onClick={() => window.open('mailto:efratep@gmail.com', '_blank')}
                      className="px-8 py-4 border-2 border-trust-blue hover:bg-trust-blue hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
                    >
                      <Mail className="w-5 h-5" />
                      efratep@gmail.com
                    </Button>
                  </div>
                  
                  <div className="pt-6 border-t border-sage-light/30">
                    <p className="text-muted-foreground italic">
                      "מקום שבו כל ילד וילדה מרגישים שרואים אותם"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing2;