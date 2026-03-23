import { Link } from "react-router-dom";
import  MainLayout  from "../components/layout/MainLayout";
import HeroBanner from "../components/common/HeroBanner";
import FeatureStrip from "../components/common/FeatureStrip";
import SectionHeader from "../components/common/SectionHeader";
import PromoBannerCarousel from "../components/common/PromoBannerCarousel";
import CategoryCard from "../components/common/CategoryCard";
import ProductCard  from "../components/product/productCard";
import {
  mockCategories,
  mockProducts,
  mockBanners,
} from "../constants/mockData";
import { useTranslation } from "react-i18next";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6 space-y-10">
        {/* Hero Banner */}
        <section className="animate-fade-in">
          <HeroBanner banners={mockBanners} />
        </section>

        {/* Categories */}
        <section
          className="animate-slide-up"
          style={{ animationDelay: "0.1s" }}
        >
          <SectionHeader
            title={t("home.shopByCategory")}
            subtitle={t("home.browseSelection")}
            viewAllLink="/categories"
          />

          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2">
            {mockCategories.slice(0, 10).map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        </section>

        {/* Best Deals */}
        <section
          className="animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <SectionHeader
            title={t("home.bestDeals")}
            subtitle={t("home.saveBig")}
            viewAllLink="/offers"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {mockProducts
              .filter((p) => p.discount > 0)
              .slice(0, 5)
              .map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
          </div>
        </section>

        {/* Premium Staples Banner */}
        <section
          className="animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=1200&h=300&fit=crop"
              alt="Premium Staples"
              className="w-full h-40 sm:h-56 object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent flex items-center px-6 sm:px-12">
              <div>
                <p className="text-primary-foreground/80 text-sm font-medium mb-1">
                  {t("home.qualityGuaranteed")}
                </p>

                <h3 className="text-xl sm:text-3xl font-bold text-primary-foreground mb-3">
                  {t("home.premiumStaples")}
                </h3>

                <Link
                  to="/category/atta-flour"
                  className="inline-block px-5 py-2 bg-card text-foreground font-semibold rounded-lg hover:bg-card/90 transition-colors text-sm"
                >
                  {t("home.shopNow")}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Promotional Offers Carousel */}
        <section
          className="animate-slide-up"
          style={{ animationDelay: "0.35s" }}
        >
          <PromoBannerCarousel />
        </section>

        {/* Popular Products */}
        <section
          className="animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          <SectionHeader
            title={t("home.popularProducts")}
            subtitle={t("home.mostLoved")}
            viewAllLink="/products?sort=popularity"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {mockProducts.slice(0, 5).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>

        {/* Daily Essentials */}
        <section
          className="animate-slide-up"
          style={{ animationDelay: "0.5s" }}
        >
          <SectionHeader
            title={t("home.dailyEssentials")}
            subtitle={t("home.stockUp")}
            viewAllLink="/category/essentials"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {mockProducts.slice(2, 8).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>

        {/* Features Strip */}
        <section
          className="animate-slide-up"
          style={{ animationDelay: "0.6s" }}
        >
          <FeatureStrip />
        </section>
      </div>
    </MainLayout>
  );
};

export default HomePage;