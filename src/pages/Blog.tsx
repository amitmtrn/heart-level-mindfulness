import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { articles, getArticleCategories } from "@/data/articles";

const ALL_CATEGORIES = "הכל";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
  const categories = useMemo(() => [ALL_CATEGORIES, ...getArticleCategories()], []);

  const visibleArticles = useMemo(() => {
    if (selectedCategory === ALL_CATEGORIES) {
      return articles;
    }
    return articles.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-right" dir="rtl">
      <Navigation />

      <section className="py-16 md:py-20 px-4 bg-gradient-section">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">כתיבה מהלב</h1>
          <p className="text-lg md:text-xl text-sage leading-relaxed max-w-2xl mx-auto">
            מחשבות, סיפורים וכלים קטנים מהקליניקה ומהחיים
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div
            className="flex flex-wrap justify-center gap-2 mb-10"
            role="tablist"
            aria-label="סינון לפי נושא"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-sage-light hover:text-sage-dark"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="space-y-6">
            {visibleArticles.map((article) => (
              <Link key={article.slug} to={`/blog/${article.slug}`} className="block group">
                <Card className="shadow-soft hover:shadow-warm transition-all duration-300 bg-card border-border">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground mb-3">
                      <span className="text-sage-dark font-medium">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-primary mb-3 leading-snug group-hover:text-sage-dark transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">{article.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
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
};

export default Blog;
