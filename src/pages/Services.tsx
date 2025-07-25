import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";

const Services = () => {
  return (
    <div className="min-h-screen bg-background text-right" dir="rtl">
      <Navigation />

      {/* Services Header */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">השירותים שלי</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              מגוון שירותים מותאמים אישית לליווי והדרכה בתחומי המיינדפולנס והטיפול התודעתי
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753352466072_xhivb30h1he&prompt=calm therapist and client in peaceful consultation room, soft natural lighting, comfortable cozy setting, mindfulness counseling session, no burqa, western clothing"
                  alt="טיפול תודעתי"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">טיפול תודעתי בגובה העיניים</h3>
                <p className="text-muted-foreground leading-relaxed">
                  טיפול אישי ומפגשים מותאמים לצרכים האישיים עם גישה הוליסטית המשלבת גוף, נפש ורגש
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753352466072_xhivb30h1he&prompt=peaceful breathing exercise, person in meditation pose, calming natural environment, stress relief practice"
                  alt="תרגולי נשימה"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">תרגולי נשימה להפגת מתח והרפיה</h3>
                <p className="text-muted-foreground leading-relaxed">
                  טכניקות נשימה מוכחות להפחתת סטרס וחרדה, ליצירת שקט פנימי ולחיזוק היכולת להתמודד עם אתגרים
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753352466072_xhivb30h1he&prompt=personalized meditation session, individual guidance, peaceful indoor setting, mindfulness practice"
                  alt="מדיטציות מותאמות אישית"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">מדיטציות מותאמות אישית</h3>
                <p className="text-muted-foreground leading-relaxed">
                  מדיטציות מיוחדות שנבנות על פי צרכים והעדפות אישיות, לחיזוק הריכוז והנוכחות
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753352466072_xhivb30h1he&prompt=guided visualization therapy, inner peace, mental clarity, guided imagery session"
                  alt="דמיון מודרך"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">דמיון מודרך לחיזוק בהירות ושקט פנימי</h3>
                <p className="text-muted-foreground leading-relaxed">
                  טכניקות דמיון לחיזוק הביטחון העצמי, הבהירות המנטלית ויצירת מרחב פנימי של שלווה
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753352466072_xhivb30h1he&prompt=group of people sitting in circle meditation, peaceful team workshop, mindfulness group session, warm atmosphere"
                  alt="סדנאות מיינדפולנס"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">סדנאות מיינדפולנס חווייתיות בקבוצות קטנות</h3>
                <p className="text-muted-foreground leading-relaxed">
                  למידה וחוויה משותפת בקבוצות אינטימיות ותומכות, לחיזוק הקשר עם עצמנו ועם אחרים
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card animate-slide-up border-border overflow-hidden">
              <div className="relative h-48">
                <img 
                  src="https://generate.plaiceholder.com?token=pk_live_1753352466072_xhivb30h1he&prompt=emotional support during stress, person in therapy session, comfort and care, emotional healing"
                  alt="ליווי רגשי"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-4">ליווי רגשי בתקופות של לחץ, שינוי או שחיקה</h3>
                <p className="text-muted-foreground leading-relaxed">
                  תמיכה והדרכה בתקופות מאתגרות ובזמנים של מעבר, להתמודדות בריאה עם קשיים
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Flexible Options */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://generate.plaiceholder.com?token=pk_live_1753352466072_xhivb30h1he&prompt=peaceful forest path with soft natural lighting, zen garden atmosphere, flexibility and adaptation in nature"
            alt="גמישות מלאה"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center animate-slide-up">
          <h3 className="text-3xl font-bold text-primary mb-8">גמישות מלאה לצרכים שלך</h3>
          <p className="text-xl text-sage leading-relaxed mb-8">
            ניתן להזמין מפגש חד-פעמי, סדנה מרוכזת או ליווי מתמשך – בהתאם לצורך.
          </p>
          <p className="text-lg text-sage font-medium">
            לא צריך לדעת כלום מראש.<br />
            רק להסכים לעצור לרגע – ולהרגיש שיש מקום. שיש מרחב. שיש דרך.
          </p>
          
          <div className="mt-8">
            <Link to="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg">
                <MessageCircle className="mr-2 h-5 w-5" />
                צרי קשר לקביעת פגישה
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary-foreground text-lg">
            מיינדפולנס בגובה הלב - מרחב לנשימה, הקשבה ושינוי
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Services;