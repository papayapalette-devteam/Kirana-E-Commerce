import { NavLink } from "react-router-dom";
import { Home, Grid3X3, Tag, ShoppingCart, User } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useTranslation } from "react-i18next";

const BottomNav = () => {
  const { itemCount } = useCart();
  const { t } = useTranslation();

  const navItems = [
    { path: "/", icon: Home, label: t("nav.home") },
    { path: "/categories", icon: Grid3X3, label: t("nav.categories") },
    { path: "/offers", icon: Tag, label: t("nav.offers") },
    { path: "/cart", icon: ShoppingCart, label: t("nav.cart") },
    { path: "/account", icon: User, label: t("nav.account") },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card border-t border-border safe-bottom">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isCart = path === "/cart";

          return (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `relative flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-lg transition-all ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : ""}`} />

                    {isCart && itemCount > 0 && (
                      <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-secondary text-secondary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                        {itemCount > 9 ? "9+" : itemCount}
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-[10px] font-medium ${
                      isActive ? "font-semibold" : ""
                    }`}
                  >
                    {label}
                  </span>

                  {isActive && (
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;