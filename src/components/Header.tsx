import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useBooking } from "@/contexts/BookingContext";
import { useAuth } from "@/contexts/AuthContext";
import { Menu, X, ShoppingBag, LogOut, User, Leaf } from "lucide-react";
import AuthDialog from "@/components/AuthDialog";

const Header = () => {
  const { lang, setLang, t } = useLanguage();
  const { bookingCount } = useBooking();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");
  const location = useLocation();

  const navLinks = [
    { to: "/", label: t("nav.home") },
    { to: "/about", label: t("nav.about") },
    { to: "/plants", label: t("nav.plants") },
    { to: "/gallery", label: t("nav.gallery") },
    { to: "/blog", label: t("nav.blog") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const openAuth = (tab: "login" | "signup") => {
    setAuthTab(tab);
    setAuthOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm">
        <div className="container-custom flex h-16 items-center justify-between px-4 md:px-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Leaf className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold font-display text-gradient-primary">
                Balaji Nursery
              </span>
              <span className="text-[10px] text-muted-foreground tracking-wider uppercase hidden sm:block">
                Tiptur, Karnataka
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${location.pathname === link.to ? "bg-primary/10 text-primary" : "text-foreground/70 hover:text-primary hover:bg-primary/5"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <button
              onClick={() => setLang(lang === "en" ? "kn" : "en")}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
            >
              {lang === "en" ? "ಕನ್ನಡ" : "English"}
            </button>

            {/* Bookings */}
            <Link
              to="/bookings"
              className="relative p-2 hover:bg-primary/10 rounded-full transition-colors"
            >
              <ShoppingBag className="h-5 w-5 text-foreground/70" />
              {bookingCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
                  {bookingCount}
                </span>
              )}
            </Link>

            {/* Auth buttons */}
            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/bookings"
                  className="flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-primary transition-colors px-2 py-1.5 rounded-lg hover:bg-primary/5"
                >
                  <User className="h-4 w-4" />
                  <span className="max-w-[100px] truncate">
                    {user.user_metadata?.display_name ||
                      user.email?.split("@")[0]}
                  </span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="p-2 hover:bg-destructive/10 rounded-full transition-colors text-foreground/70 hover:text-destructive"
                  title={t("nav.logout")}
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <button
                  onClick={() => openAuth("login")}
                  className="text-sm font-medium px-4 py-2 rounded-lg hover:bg-muted transition-colors"
                >
                  {t("nav.login")}
                </button>
                <button
                  onClick={() => openAuth("signup")}
                  className="text-sm font-semibold px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-secondary transition-colors shadow-sm"
                >
                  {t("nav.signup")}
                </button>
              </div>
            )}

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-background animate-fade-in">
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${location.pathname === link.to ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/bookings"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-muted flex items-center gap-2"
              >
                <ShoppingBag className="h-4 w-4" />
                {t("nav.myBookings")}{" "}
                {bookingCount > 0 && (
                  <span className="bg-accent text-accent-foreground text-xs px-2 py-0.5 rounded-full">
                    {bookingCount}
                  </span>
                )}
              </Link>
              <div className="border-t border-border mt-2 pt-2">
                {user ? (
                  <>
                    <div className="px-4 py-2 text-sm text-muted-foreground flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {user.user_metadata?.display_name || user.email}
                    </div>
                    <button
                      onClick={() => {
                        signOut();
                        setMobileOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10"
                    >
                      {t("nav.logout")}
                    </button>
                  </>
                ) : (
                  <div className="flex gap-2 px-4 py-2">
                    <button
                      onClick={() => {
                        openAuth("login");
                        setMobileOpen(false);
                      }}
                      className="flex-1 text-center py-2.5 rounded-lg text-sm font-medium border border-border hover:bg-muted"
                    >
                      {t("nav.login")}
                    </button>
                    <button
                      onClick={() => {
                        openAuth("signup");
                        setMobileOpen(false);
                      }}
                      className="flex-1 text-center py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:bg-secondary"
                    >
                      {t("nav.signup")}
                    </button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        defaultTab={authTab}
      />
    </>
  );
};

export default Header;
