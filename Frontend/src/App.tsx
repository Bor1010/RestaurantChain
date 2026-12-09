import React from 'react';
import { Header } from './pages/Home/Header';
import { Hero } from './pages/Home/Hero';
import { MenuCategories } from './pages/Home/MenuCategories';
import { Footer } from './pages/Home/Footer';
import { AboutPage } from './pages/About/AboutPage';
import { TableReservations } from './pages/TableReservations/TableReservations';
import { Contacts } from './pages/Contacts/Contacts';
import { MenuCategoriesPage } from './pages/Menu/MenuCategoriesPage';
import { MenuItemsPage } from './pages/Menu/MenuItemsPage';
import type { MenuCategory } from './services/menuService';
import { LanguageProvider } from './locales/LanguageContext';

interface SelectedMenuCategory {
  restaurantId: number;
  category: MenuCategory;
}

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = React.useState<'home' | 'about' | 'reservations' | 'contacts' | 'menuCategories' | 'menuItems'>('home');
  const [selectedCategory, setSelectedCategory] = React.useState<SelectedMenuCategory | null>(null);
  const [selectedCityCode, setSelectedCityCode] = React.useState<string | null>(null);

  const goHome = () => {
    setSelectedCityCode(null);
    setCurrentPage('home');
  };
  const openMenuCategories = () => {
    setSelectedCityCode(null);
    setCurrentPage('menuCategories');
  };
  const openAbout = () => setCurrentPage('about');
  const openContacts = () => setCurrentPage('contacts');

  return (
    <LanguageProvider>
      <div className="page-container">
        <main className="main-content">
          {currentPage === 'home' ? (
            <>
              <Header
                onAboutClick={openAbout}
                onMenuClick={openMenuCategories}
                onContactsClick={openContacts}
              />
              <Hero onBookTable={() => setCurrentPage('reservations')} />
              <MenuCategories
                onOpenMenu={(cityCode) => {
                  setSelectedCityCode(cityCode);
                  setCurrentPage('menuCategories');
                }}
              />
              <Footer />
            </>
          ) : currentPage === 'about' ? (
            <>
              <Header
                onAboutClick={openAbout}
                onMenuClick={openMenuCategories}
                onContactsClick={openContacts}
              />
              <AboutPage onBackHome={goHome} />
            </>
          ) : currentPage === 'reservations' ? (
            <TableReservations onBack={goHome} />
          ) : currentPage === 'menuCategories' ? (
            <MenuCategoriesPage
              initialCityCode={selectedCityCode}
              onBack={goHome}
              onSelectCategory={(restaurantId, category) => {
                setSelectedCityCode(null);
                setSelectedCategory({ restaurantId, category });
                setCurrentPage('menuItems');
              }}
            />
          ) : currentPage === 'menuItems' && selectedCategory ? (
            <MenuItemsPage
              restaurantId={selectedCategory.restaurantId}
              category={selectedCategory.category}
              onBack={() => setCurrentPage('menuCategories')}
            />
          ) : (
            <Contacts onBack={goHome} />
          )}
        </main>
      </div>
    </LanguageProvider>
  );
};

export default App;
