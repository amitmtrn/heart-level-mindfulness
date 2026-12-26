import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getArticleBySlug } from "@/data/articles";

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen bg-background text-right flex flex-col" dir="rtl">
        <Navigation />
        <section className="flex-1 py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-3xl font-bold text-primary mb-4">הפוסט הזה לא נמצא</h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              ייתכן שהקישור השתנה, או שהעמוד כבר לא זמין.
            </p>
            <Link
              to="/blog"
              className="text-primary font-medium hover:text-sage-dark transition-colors"
            >
              חזרה לכתיבה מהלב
            </Link>
          </div>
        </section>
        <footer className="py-12 px-4 bg-primary">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-primary-foreground text-lg">
              מיינדפולנס בגובה הלב - מרחב לנשימה, הקשבה ושינוי
            </p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-right" dir="rtl">
      <Navigation />

      <article className="py-12 md:py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/blog"
            className="inline-block text-sm text-primary font-medium hover:text-sage-dark transition-colors mb-8"
          >
            חזרה לכתיבה מהלב
          </Link>

          <header className="mb-10 animate-fade-in">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground mb-4">
              <span className="text-sage-dark font-medium">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.dateDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
              {article.title}
            </h1>
          </header>

          <div className="space-y-10">
            {article.sections.map((section, index) => (
              <section key={`${article.slug}-${index}`}>
                {section.subheading ? (
                  <h2 className="text-2xl font-bold text-primary mb-4 leading-snug">
                    {section.subheading}
                  </h2>
                ) : null}
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={`${article.slug}-${index}-${paragraphIndex}`}
                      className="text-lg text-foreground/90 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.quote ? (
                  <blockquote className="mt-6 border-r-4 border-sage bg-sage-light/30 rounded-lg px-5 py-4">
                    <p className="text-lg text-sage-dark leading-relaxed font-medium">
                      {section.quote}
                    </p>
                  </blockquote>
                ) : null}
              </section>
            ))}
          </div>

          <Card className="mt-14 shadow-soft bg-card border-border">
            <CardContent className="p-6 md:p-8 text-center">
              <p className="text-lg text-sage leading-relaxed mb-6">
                המילים האלה פגשו אותך? אפשר לדבר ברוגע ובלי התחייבות
              </p>
              <Link to="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6">
                  ליצירת קשר
                </Button>
              </Link>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <Link
              to="/blog"
              className="text-primary font-medium hover:text-sage-dark transition-colors"
            >
              חזרה לכתיבה מהלב
            </Link>
          </div>
        </div>
      </article>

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

export default BlogArticle;
