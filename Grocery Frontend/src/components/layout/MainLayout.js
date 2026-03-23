import Header from "./Header";
import BottomNav from "./BottomNav";
import Footer from "./Footer";

const MainLayout = ({ children, hideFooter = false }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pb-20 md:pb-0">
        {children}
      </main>

      {!hideFooter && <Footer />}

      <BottomNav />
    </div>
  );
};

export default MainLayout;