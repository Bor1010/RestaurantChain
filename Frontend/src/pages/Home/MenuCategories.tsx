import React, { useEffect, useRef, useState } from 'react';
import './MenuCategories.css';

import arrowLeftImg from './Images/ArrowLeft.png';
import arrowRightImg from './Images/ArrowRight.png';
import ashDodImg from './Images/Ashdod.png';
import ashkelonImg from './Images/Ashkelon.png';
import batYamImg from './Images/Bat-Yam.png';
import haifaImg from './Images/Haifa.png';
import herzliyaImg from './Images/Herzliya.png';
import jerusalemImg from './Images/Jerusalem.png';
import netanyaImg from './Images/Netanya.png';
import telAvivImg from './Images/Tel-Aviv.png';
import { useLanguage, useTranslations } from '../../locales/LanguageContext';
import { getRestaurants } from '../../services/restaurantsService';

interface MenuCategoriesProps {
  onOpenMenu: (cityCode: string) => void;
}

interface City {
  cityCode: string;
  cityName: string;
}

const cityImages: Record<string, string> = {
  ASHDOD: ashDodImg,
  ASHKELON: ashkelonImg,
  'BAT-YAM': batYamImg,
  HAIFA: haifaImg,
  HERZLIYA: herzliyaImg,
  JERUSALEM: jerusalemImg,
  NETANYA: netanyaImg,
  'TEL-AVIV': telAvivImg,
};

export const MenuCategories: React.FC<MenuCategoriesProps> = ({ onOpenMenu }) => {
  const t = useTranslations();
  const { language } = useLanguage();
  const [cities, setCities] = useState<City[]>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isCurrentRequest = true;

    getRestaurants(language)
      .then((restaurants) => {
        if (isCurrentRequest) {
          const uniqueCities = new Map<string, City>();
          restaurants.forEach(({ cityCode, cityName }) => {
            if (!uniqueCities.has(cityCode)) {
              uniqueCities.set(cityCode, { cityCode, cityName });
            }
          });
          setCities([...uniqueCities.values()]);
        }
      })
      .catch(() => {
        if (isCurrentRequest) {
          setCities([]);
        }
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [language]);

  const updateArrows = () => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild;
    const lastCard = track.lastElementChild;
    if (!(firstCard instanceof HTMLElement) || !(lastCard instanceof HTMLElement)) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }

    const trackBounds = track.getBoundingClientRect();
    const visibleLeft = trackBounds.left + track.clientLeft;
    const visibleRight = visibleLeft + track.clientWidth;
    setCanScrollLeft(firstCard.getBoundingClientRect().left < visibleLeft - 1);
    setCanScrollRight(lastCard.getBoundingClientRect().right > visibleRight + 1);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [cities]);

  const scrollCities = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>('.city-card');
    if (!firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    track.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <section className="menu-categories-section" id="menu">
        <div className="cities-panel">

          <h2 className="cities-title">{t.menu.chooseLocation}</h2>

          <div className="cities-carousel">
            <button
              type="button"
              className="cities-arrow cities-arrow-prev"
              aria-label={t.menu.previousCities}
              disabled={!canScrollLeft}
              onClick={() => scrollCities(-1)}
            >
              <img src={arrowLeftImg} alt="" className="cities-arrow-image" />
            </button>

            <div className="cities-track" ref={trackRef} onScroll={updateArrows}>
              {cities.map((city) => (
                <button
                  key={city.cityCode}
                  type="button"
                  className="city-card"
                  onClick={() => onOpenMenu(city.cityCode)}
                >
                  <h3 className="city-title">{city.cityName}</h3>
                  <img
                    src={cityImages[city.cityCode.toUpperCase()]}
                    alt={city.cityName}
                    className="city-image"
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              className="cities-arrow cities-arrow-next"
              aria-label={t.menu.nextCities}
              disabled={!canScrollRight}
              onClick={() => scrollCities(1)}
            >
              <img src={arrowRightImg} alt="" className="cities-arrow-image" />
            </button>
          </div>
        </div>
    </section>
  );
};
