import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Users, Heart, TreePine, Sparkles, MapPin } from "lucide-react";

const MindfulnessLanding = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-right" dir="rtl">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-nature px-4">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=woman meditating touch heart, dark background" 
            alt="אישה במדיטציה בטבע"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            מיינדפולנס בגובה הלב
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto drop-shadow-md">
            ליווי אישי וסדנאות למבוגרים – להפחתת סטרס, חיבור פנימי וריפוי רגשי
          </p>
          <Button 
            onClick={scrollToContact}
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg shadow-warm"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            בואי נתחיל יחד
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <div className="mb-12">
            <p className="text-xl text-sage leading-relaxed mb-8">
              אני אפרת אביגד – בעלת תואר שני בחינוך מיוחד, מורה עם ניסיון של מעל 20 שנה, מדריכת מיינדפולנס מוסמכת ממכון וינגייט, ומטפלת תודעתית.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              אני מלווה מבוגרים – נשים וגברים, הורים, אנשי טיפול וחינוך, וגם בני נוער וילדים – בתקופות של עומס, חרדה, קושי בשינה, בלבול, תחושת תקיעות או חרדת מבחנים.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              המפגש מתחיל בעצירה – נשימה, הקשבה, וחיבור למה שזקוק לריפוי מבפנים.
            </p>
          </div>
        </div>
      </section>

      {/* What I Offer Section */}
      <section className="py-20 px-4 bg-gradient-warmth">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl font-bold text-primary mb-8">מה אני מציעה?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=calm therapist and client in peaceful consultation room, soft natural lighting, comfortable cozy setting, mindfulness counseling session" 
                  alt="טיפול אישי"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">טיפול תודעתי בגובה העיניים</h3>
                <p className="text-muted-foreground leading-relaxed">
                  טיפול אישי ומפגשים מותאמים לצרכים האישיים
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=peaceful breathing exercise, person in meditation pose, calming natural environment, stress relief practice" 
                  alt="תרגולי נשימה"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">תרגולי נשימה להפגת מתח והרפיה</h3>
                <p className="text-muted-foreground leading-relaxed">
                  טכניקות נשימה מוכחות להפחתת סטרס וחרדה
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=personalized meditation session, individual guidance, peaceful indoor setting, mindfulness practice" 
                  alt="מדיטציות מותאמות אישית"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">מדיטציות מותאמות אישית</h3>
                <p className="text-muted-foreground leading-relaxed">
                  מדיטציות מיוחדות שנבנות על פי צרכים והעדפות אישיות
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=guided visualization therapy, inner peace, mental clarity, guided imagery session" 
                  alt="דמיון מודרך"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">דמיון מודרך לחיזוק בהירות ושקט פנימי</h3>
                <p className="text-muted-foreground leading-relaxed">
                  טכניקות דמיון לחיזוק הביטחון העצמי והבהירות המנטלית
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=group of people sitting in circle meditation, peaceful team workshop, mindfulness group session, warm atmosphere" 
                  alt="סדנאות מיינדפולנס"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">סדנאות מיינדפולנס חווייתיות בקבוצות קטנות</h3>
                <p className="text-muted-foreground leading-relaxed">
                  למידה וחוויה משותפת בקבוצות אינטימיות ותומכות
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=emotional support during stress, person in therapy session, comfort and care, emotional healing" 
                  alt="ליווי רגשי"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">ליווי רגשי בתקופות של לחץ, שינוי או שחיקה</h3>
                <p className="text-muted-foreground leading-relaxed">
                  תמיכה והדרכה בתקופות מאתגרות ובזמנים של מעבר
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12 animate-slide-up">
            <p className="text-lg text-sage font-medium">
              לא צריך לדעת כלום מראש.<br />
              רק להסכים לעצור לרגע – ולהרגיש שיש מקום. שיש מרחב. שיש דרך.
            </p>
          </div>
        </div>
      </section>

      {/* Flexible Options */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=peaceful forest path with soft natural lighting, zen garden atmosphere, flexibility and adaptation in nature" 
            alt="גמישות מלאה"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center animate-slide-up">
          <h3 className="text-3xl font-bold text-primary mb-8">גמישות מלאה לצרכים שלך</h3>
          <p className="text-xl text-sage leading-relaxed">
            ניתן להזמין מפגש חד-פעמי, סדנה מרוכזת או ליווי מתמשך – בהתאם לצורך.
          </p>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <div className="flex justify-center mb-6">
            <MapPin className="h-12 w-12 text-primary" />
          </div>
          <h3 className="text-3xl font-bold text-primary mb-6">המיקום שלנו</h3>
          <Card className="shadow-soft bg-card border-border">
            <CardContent className="p-8">
              <p className="text-xl text-sage leading-relaxed">
                המפגשים מתקיימים באווירה ביתית, נעימה ומכילה – 
                <span className="font-bold text-primary"> בבית דגן</span>
              </p>
              <p className="text-lg text-muted-foreground mt-4">
                (ניתן גם לתאם מפגשים אונליין מכל מקום בארץ ובעולם)
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-nature">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <h3 className="text-4xl font-bold text-primary mb-8">בואי נתחיל את המסע יחד</h3>
          <p className="text-xl text-sage mb-8 leading-relaxed">
            מוזמנ.ת לשלוח לי הודעה ולהתייעץ מה הכי נכון ומתאים לך
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg shadow-warm"
              onClick={() => window.open('https://wa.me/972', '_blank')}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              שלחי הודעה בווטסאפ
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg"
              onClick={() => window.location.href = 'mailto:contact@mindfulness.co.il'}
            >
              שלחי אימייל
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <TreePine className="h-8 w-8 text-primary-foreground" />
          </div>
          <p className="text-primary-foreground text-lg">
            מיינדפולנס בגובה הלב - מרחב לנשימה, הקשבה ושינוי
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MindfulnessLanding;