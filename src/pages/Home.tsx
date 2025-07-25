import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-right" dir="rtl">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-nature px-4">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://generate.plaiceholder.com?token=pk_live_1753343606834_pz9gtvs8ekk&prompt=person in peaceful meditation pose with hands on heart, warm golden light, serene atmosphere, heart-centered mindfulness practice" 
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/contact">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg shadow-warm"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                בואי נתחיל יחד
              </Button>
            </Link>
            <Link to="/about">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg"
              >
                קראי עליי
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Brief Introduction */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <div className="mb-12">
            <p className="text-xl text-sage leading-relaxed mb-8">
              אני אפרת אביגד – בעלת תואר שני בחינוך מיוחד, מורה עם ניסיון של מעל 20 שנה, מדריכת מיינדפולנס מוסמכת ממכון וינגייט, ומטפלת תודעתית.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              אני מלווה מבוגרים – נשים וגברים, הורים, אנשי טיפול וחינוך, וגם בני נוער וילדים – בתקופות של עומס, חרדה, קושי בשינה, בלבול, תחושת תקיעות או חרדת מבחנים.
            </p>
            <Link to="/about">
              <Button variant="outline" size="lg" className="mb-8">
                קראי עוד עליי
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Services Overview */}
      <section className="py-20 px-4 bg-gradient-warmth">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary mb-8">מה אני מציעה?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            ליווי אישי, סדנאות וכלים פרקטיים להפחתת סטרס וחיבור פנימי
          </p>
          <Link to="/services">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg">
              לכל השירותים
            </Button>
          </Link>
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

export default Home;