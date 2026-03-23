import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  User,
  MapPin,
  ChevronDown,
  X,
  Search,
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useLocation } from "../../context/LocationContext";
import  SearchBar  from "../search/SearchBar";
import { useTranslation } from "react-i18next";

import logo from "../../Assests/logo.png";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const { itemCount } = useCart();
  const { location, openLocationDialog } = useLocation();

  const { t } = useTranslation();

  const getLocationDisplay = () => {
    if (!location) return "Select location";

    if (location.pincode) {
      return `${location.area || location.city || "Delivering to"} ${
        location.pincode
      }`;
    }

    return location.city || location.area || "Location set";
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      {/* Top Bar - Location */}
      <div className="bg-primary/5 py-1.5 px-4">
        <div className="container mx-auto flex items-center justify-between">
          <button
            onClick={openLocationDialog}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <MapPin className="w-4 h-4 text-primary" />

            <span className="font-medium">{t("nav.deliverTo")}</span>

            <span className="text-foreground font-semibold truncate max-w-[150px] sm:max-w-[200px]">
              {getLocationDisplay()}
            </span>

            <ChevronDown className="w-4 h-4" />
          </button>

          <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
            <span>
              🚚 {t("features.freeDelivery")} -{" "}
              {t("features.freeDeliveryDesc", { amount: "₹499" })}
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src={logo}
              alt="MrKiraana - Monthly Groceries at Your Door Step"
              className="h-10 sm:h-12 w-auto"
            />
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-4">
            <SearchBar />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Mobile Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-2.5 rounded-xl hover:bg-muted transition-colors"
            >
              {isSearchOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </button>

            {/* User */}
            <Link
              to="/account"
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl hover:bg-muted transition-colors"
            >
              <User className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium">{t("common.account")}</span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />

              <span className="hidden sm:inline text-sm font-semibold">
                {t("common.cart")}
              </span>

              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-secondary text-secondary-foreground text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden mt-3 animate-slide-up">
            <SearchBar
              isMobile
              autoFocus
              onClose={() => setIsSearchOpen(false)}
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;