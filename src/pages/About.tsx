import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";

const About = () => {
  return (
    <div className="min-h-screen bg-background text-right" dir="rtl">
      <Navigation />
      
      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">אודותיי</h1>
          </div>
          
          <div className="animate-slide-up">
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
        </div>
      </section>

      {/* My Approach */}
      <section className="py-20 px-4 bg-gradient-warmth">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8">הגישה שלי</h2>
          </div>
          
          <div className="prose prose-lg max-w-none text-muted-foreground" dir="rtl">
            <p className="mb-6">
              אני מאמינה שכל אדם נושא בתוכו את הכוח לריפוי ולשינוי. התפקיד שלי הוא ללוות אותך במסע הזה – ליצור מרחב בטוח ומכיל שבו תוכלי להתחבר לעצמך, לנשום ולהרגיש.
            </p>
            <p className="mb-6">
              השילוב שלי בין מיינדפולנס לטיפול תודעתי מאפשר גישה הוליסטית – עבודה עם הגוף, הנפש והרגש כמקשה אחת. כל מפגש מותאם באופן אישי לצרכים ולקצב שלך.
            </p>
            <p>
              לא צריך לדעת כלום מראש. רק להסכים לעצור לרגע – ולהרגיש שיש מקום. שיש מרחב. שיש דרך.
            </p>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <div className="flex justify-center mb-6">
            <MapPin className="h-12 w-12 text-primary" />
          </div>
          <h3 className="text-3xl font-bold text-primary mb-6">המיקום</h3>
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
          
          <div className="mt-8">
            <Link to="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg">
                <MessageCircle className="mr-2 h-5 w-5" />
                צרי קשר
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

export default About;