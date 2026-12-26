import articlesJson from "./articles-for-site.json";

export type ArticleSection = {
  subheading?: string;
  paragraphs: string[];
  quote?: string;
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateDisplay: string;
  readingTime: string;
  excerpt: string;
  sections: ArticleSection[];
};

export const articles = articlesJson as Article[];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticleCategories(): string[] {
  return [...new Set(articles.map((article) => article.category))];
}
