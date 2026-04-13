import React, { useState } from "react";

const newsData = [
  {
    id: 1,
    date: "6 Nisan 2026, Pazartesi",
    title: "Tatvanda Kalpler Ritimle Attı",
    thumb: "/images/tatvan-belediyesi-fotograf-galerisi-4.webp",
    image: "/images/tatvan-belediyesi-fotograf-galerisi-4.webp",
  },
  {
    id: 2,
    date: "1 Nisan 2026, Çarşamba",
    title: "Başkan Bahadır, 3 Aylık Bebeğin Hayatını Kurtaran Zabıta Ekibini Ödüllendirdi.",
    thumb: "/images/tatvan-belediyesi-fotograf-galerisi-8.webp",
    image: "/images/tatvan-belediyesi-fotograf-galerisi-8.webp",
  },
  {
    id: 3,
    date: "31 Mart 2026, Salı",
    title: "Uluslararası Sıfır Atık Günü Bahçelievler'de Kutlandı",
    thumb: "/images/tatvan-belediyesi-fotograf-galerisi-10.webp",
    image: "/images/tatvan-belediyesi-fotograf-galerisi-10.webp",
  },
  {
    id: 4,
    date: "16 Mart 2026, Pazartesi",
    title: "Tatvanda Gazze'ye İyilik Sofrası",
    thumb: "/images/tatvan-belediyesi-fotograf-galerisi-7.webp",
    image: "/images/tatvan-belediyesi-fotograf-galerisi-7.webp",
  },
  {
    id: 5,
    date: "11 Mart 2026, Çarşamba",
    title: "Yıkılan 8 Katlı Bina ile İlgili Basın Açıklaması",
    thumb: "/images/tatvan-belediyesi-fotograf-galerisi-12.webp",
    image: "/images/tatvan-belediyesi-fotograf-galerisi-12.webp",
  },
];

const Haberler = () => {
  const [activeCard, setActiveCard] = useState(newsData[0]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] lg:grid-cols-[420px_1fr] gap-5 lg:gap-6 items-start">
        <div className="flex flex-col gap-3 sm:gap-4 order-2 md:order-1">
          {newsData.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setActiveCard(item)}
              className="relative overflow-hidden rounded-2xl lg:rounded-[28px] bg-[#b3b7c4] p-3 sm:p-4 group cursor-pointer transition-all duration-300 hover:shadow-md"
            >
              <span className="absolute inset-y-0 left-0 w-0 bg-[#1f2b4c] transition-all duration-500 group-hover:w-full"></span>

              <div className="relative z-10 flex items-center gap-3 sm:gap-4">
                <img
                  src={item.thumb}
                  alt={item.title}
                  className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-xl lg:rounded-2xl object-cover shrink-0"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] sm:text-xs lg:text-sm text-[#5b6480] mb-1 sm:mb-2 group-hover:text-white/80 transition duration-300">
                    {item.date}
                  </p>

                  <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-semibold text-[#33446f] group-hover:text-white leading-snug line-clamp-2 transition duration-300">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative order-1 md:order-2 rounded-2xl lg:rounded-[34px] overflow-hidden bg-gray-200 h-[260px] sm:h-[340px] md:h-[520px] lg:h-[640px]">
          <img
            key={activeCard.id}
            src={activeCard.image}
            alt={activeCard.title}
            className="w-full h-full object-cover transition-all duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-0"></div>

          <div className="absolute bottom-4 left-4 z-10 pr-4">
            <p className="text-xs sm:text-sm text-white/80 mb-2">
              {activeCard.date}
            </p>
            <h2 className="text-white text-lg sm:text-2xl lg:text-3xl font-bold leading-tight line-clamp-2">
              {activeCard.title}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Haberler;