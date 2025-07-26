import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import Navigation from "@/components/Navigation";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background text-right" dir="rtl">
      <Navigation />

      {/* Contact Header */}
      <section className="py-20 px-4 bg-gradient-nature">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">בואי נתחיל את המסע יחד</h1>
          <p className="text-xl text-sage mb-8 leading-relaxed">
            מוזמנת לשלוח לי הודעה ולהתייעץ מה הכי נכון ומתאים לך
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="shadow-soft bg-card border-border">
              <CardContent className="p-8 text-center">
                <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-4">WhatsApp</h3>
                <p className="text-muted-foreground mb-6">
                  הדרך הקלה והמהירה ביותר לפנות אליי
                </p>
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg shadow-warm w-full"
                  onClick={() => window.open('https://wa.me/972547361161', '_blank')}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  שלחי הודעה בווטסאפ
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-card border-border">
              <CardContent className="p-8 text-center">
                <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-4">אימייל</h3>
                <p className="text-muted-foreground mb-6">
                  לשאלות מפורטות או תיאום מפגשים
                </p>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg w-full"
                  onClick={() => window.location.href = 'mailto:efratep@gmail.com'}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  שלחי אימייל
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Location Info */}
          <Card className="shadow-soft bg-card border-border">
            <CardContent className="p-8 text-center">
              <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-4">המיקום</h3>
              <p className="text-lg text-sage leading-relaxed mb-4">
                המפגשים מתקיימים באווירה ביתית, נעימה ומכילה – 
                <span className="font-bold text-primary"> בבית דגן</span>
              </p>
              <p className="text-muted-foreground">
                (ניתן גם לתאם מפגשים אונליין מכל מקום בארץ ובעולם)
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gradient-warmth">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">שאלות נפוצות</h2>
          
          <div className="space-y-6">
            <Card className="shadow-soft bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-primary mb-3">האם צריך ניסיון קודם במיינדפולנס?</h3>
                <p className="text-muted-foreground">
                  בכלל לא! אין צורך בידע או ניסיון קודם. המפגש מותאם לרמתך ולצרכים שלך.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-primary mb-3">כמה זמן נמשך מפגש?</h3>
                <p className="text-muted-foreground">
                  מפגש אישי נמשך כשעה וחצי. סדנאות יכולות להיות באורכים שונים בהתאם לנושא.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-soft bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-primary mb-3">האם אפשר לקיים מפגש חד-פעמי?</h3>
                <p className="text-muted-foreground">
                  כמובן! ניתן להזמין מפגש חד-פעמי, מספר מפגשים או ליווי מתמשך - בהתאם לצורך שלך.
                </p>
              </CardContent>
            </Card>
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

export default Contact;