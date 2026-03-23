import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import logo from "../../Assests/logo.png";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-foreground text-primary-foreground mt-auto">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div>
            <div className="mb-4">
              <img
                src={logo}
                alt="MrKiraana"
                className="h-12 w-auto brightness-0 invert"
              />
            </div>

            <p className="text-sm text-primary-foreground/70 mb-4">
              Your trusted neighborhood grocery store, now online. Quality
              products delivered fresh to your doorstep.
            </p>

            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href="#"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="#"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>

              <a
                href="#"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t("common.viewAll")}</h4>

            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <Link to="/about" className="hover:text-primary-foreground transition-colors">
                  {t("footer.aboutUs")}
                </Link>
              </li>

              <li>
                <Link to="/categories" className="hover:text-primary-foreground transition-colors">
                  {t("nav.categories")}
                </Link>
              </li>

              <li>
                <Link to="/offers" className="hover:text-primary-foreground transition-colors">
                  {t("nav.offers")}
                </Link>
              </li>

              <li>
                <Link to="/account/orders" className="hover:text-primary-foreground transition-colors">
                  {t("orders.trackOrder")}
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-primary-foreground transition-colors">
                  {t("footer.contactUs")}
                </Link>
              </li>

              <li>
                <Link to="/admin" className="hover:text-primary-foreground transition-colors font-medium">
                  {t("admin.dashboard")}
                </Link>
              </li>

              <li>
                <Link to="/delivery/login" className="hover:text-primary-foreground transition-colors font-medium">
                  {t("delivery.dashboard")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">{t("features.support")}</h4>

            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <Link to="/help" className="hover:text-primary-foreground transition-colors">
                  {t("footer.helpCenter")}
                </Link>
              </li>

              <li>
                <Link to="/shipping" className="hover:text-primary-foreground transition-colors">
                  {t("footer.shippingPolicy")}
                </Link>
              </li>

              <li>
                <Link to="/returns" className="hover:text-primary-foreground transition-colors">
                  {t("footer.refundPolicy")}
                </Link>
              </li>

              <li>
                <Link to="/privacy" className="hover:text-primary-foreground transition-colors">
                  {t("footer.privacyPolicy")}
                </Link>
              </li>

              <li>
                <Link to="/terms" className="hover:text-primary-foreground transition-colors">
                  {t("footer.termsOfService")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{t("footer.contactUs")}</h4>

            <div className="text-sm text-primary-foreground/70 mb-4">
              <p className="font-medium text-primary-foreground">HARISH KUMAR</p>
              <p>VED PRAKASH</p>
              <p className="text-xs mt-1">GSTIN/UIN: 09ADIPP2746H1Z9</p>
            </div>

            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  160, PREM NAGAR, GHAZIABAD, Ghaziabad, Uttar Pradesh, 201001
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0" />
                <a
                  href="tel:+919891103211"
                  className="hover:text-primary-foreground transition-colors"
                >
                  +91 9891103211
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0" />
                <a
                  href="mailto:Iamnishantraheja@gmail.com"
                  className="hover:text-primary-foreground transition-colors"
                >
                  Iamnishantraheja@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>© 2024 MrKiraana. {t("footer.allRightsReserved")}.</p>

          <div className="flex items-center gap-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png"
              alt="Visa"
              className="h-6 opacity-70"
            />

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png"
              alt="Mastercard"
              className="h-6 opacity-70"
            />

            <span className="text-xs">
              🔒 {t("features.securePayment")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;