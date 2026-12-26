import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "בית", path: "/" },
    { name: "אודותיי", path: "/about" },
    { name: "השירותים שלי", path: "/services" },
    { name: "הורים וילדים", path: "/landing-4" },
    { name: "כתיבה מהלב", path: "/blog" },
    { name: "צור קשר", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/blog") {
      return location.pathname === "/blog" || location.pathname.startsWith("/blog/");
    }
    return location.pathname === path;
  };

  return (
    <nav className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-xl font-bold text-primary">מיינדפולנס בגובה הלב</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center" dir="rtl">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`ml-[15px] transition-colors hover:text-primary ${
                  isActive(item.path) 
                    ? "text-primary font-medium" 
                    : "text-muted-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border" dir="rtl">
            <div className="py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`ml-[15px] block px-4 py-2 transition-colors hover:bg-muted rounded-md ${
                    isActive(item.path) 
                      ? "text-primary font-medium bg-muted" 
                      : "text-muted-foreground"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;