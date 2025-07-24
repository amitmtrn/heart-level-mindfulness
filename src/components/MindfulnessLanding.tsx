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
            src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=silhouette of person meditating in dark forest, evening twilight, very dark atmospheric background, deep shadows, minimal light, peaceful meditation pose" 
            alt="אישה במדיטציה בטבע"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto animate-fade-in">
          <div className="flex justify-center mb-6">
            <TreePine className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            🌿 מיינדפולנס בגובה הלב 🌿
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto drop-shadow-md">
            מרחב לנשימה, הקשבה ושינוי – שמתאים בדיוק למי שאת.ה, ולמה שאת.ה מתמודד.ת איתו.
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

      {/* What I Offer Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-primary mb-4">✨ מה אני מציעה?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Individual Sessions */}
            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=calm therapist and client in peaceful consultation room, soft natural lighting, comfortable cozy setting, mindfulness counseling session" 
                  alt="מפגש מיינדפולנס אישי"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 text-center">
                <div className="bg-sage-light rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center -mt-16 relative z-10">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">🧘‍♀️ מפגשים אישיים בליווי מיינדפולנס</h3>
                <p className="text-muted-foreground leading-relaxed">
                  להפחתת סטרס, התמודדות עם חרדות, קשיי שינה, הכנה למבחן חשוב או ראיון עבודה, או פשוט רגע לעצמך בתוך שגרה עמוסה.
                </p>
                <p className="text-sage font-medium mt-4">
                  המפגש מותאם אישית – בגובה הלב, בלי שיפוט, עם הרבה הקשבה.
                </p>
              </CardContent>
            </Card>

            {/* Group Workshops */}
            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=group of people sitting in circle meditation, peaceful team workshop, mindfulness group session, warm atmosphere" 
                  alt="סדנת מיינדפולנס קבוצתית"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 text-center">
                <div className="bg-earth-light rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center -mt-16 relative z-10">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">👥 סדנאות פרטיות לקבוצות</h3>
                <p className="text-muted-foreground leading-relaxed">
                  מתאים לימי גיבוש, לצוותים בעבודה או לחברים שרוצים לחוות יחד תרגול של נוכחות, מיקוד, הקשבה ורגיעה.
                </p>
              </CardContent>
            </Card>

            {/* Age-Adapted Workshops */}
            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border md:col-span-2 lg:col-span-1 overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=happy family doing yoga together, children and adults in meditation pose, intergenerational mindfulness workshop" 
                  alt="סדנת מיינדפולנס משפחתית"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 text-center">
                <div className="bg-warmth rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center -mt-16 relative z-10">
                  <TreePine className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">👨‍👩‍👧‍👦 סדנאות מותאמות לילדים, מתבגרים ומבוגרים</h3>
                <p className="text-muted-foreground leading-relaxed">
                  עם תרגולים חווייתיים, מותאמים לגיל ולצרכים – ולמידה של כלים פרקטיים לחיים.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Flexible Options */}
      <section className="py-20 px-4 bg-gradient-warmth">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <h3 className="text-3xl font-bold text-primary mb-8">🎁 גמישות מלאה לצרכים שלך</h3>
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
                📍 (ניתן גם לתאם מפגשים אונליין מכל מקום בארץ ובעולם)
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
            💌 מוזמנ.ת לשלוח לי הודעה ולהתייעץ מה הכי נכון ומתאים לך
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
              📧 שלחי אימייל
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
            🌿 מיינדפולנס בגובה הלב - מרחב לנשימה, הקשבה ושינוי 🌿
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MindfulnessLanding;