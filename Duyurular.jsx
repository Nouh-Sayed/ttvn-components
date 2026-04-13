import React, { useMemo, useRef, useState } from "react";
import {
  FaBell,
  FaBriefcase,
  FaRss,
  FaRegCalendarAlt,
  FaArrowRight,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const tabs = [
  { id: "duyurular", label: "DUYURULAR", icon: <FaBell /> },
  { id: "ihaleler", label: "İHALELER", icon: <FaBriefcase /> },
  { id: "meclis", label: "MECLİS GÜNDEMİ", icon: <FaRss /> },
];

const data = {
  duyurular: [
    { title: "Kentsel Dönüşüm Basın Açıklaması", time: "3 ay önce" },
    { title: "SNC Uygunluk Değerlendirme Protokol", time: "3 ay önce" },
    { title: "Yenibosna Basın Aksı 2227 ve 2228 Adalar 18.Madde...", time: "4 ay önce" },
    { title: "Başarı Puanlarına İlişkin Kesin İlan Duyurusu", time: "5 ay önce" },
    { title: "YEREL YÖNETİMLER PERSONELİNİN GÖREVDE...", time: "5 ay önce" },
    { title: "Yeni Duyuru 6", time: "1 hafta önce" },
    { title: "Yeni Duyuru 7", time: "2 hafta önce" },
    { title: "Yeni Duyuru 8", time: "2 hafta önce" },
  ],
  ihaleler: [
    { title: "İhale Duyurusu 1", time: "1 hafta önce" },
    { title: "İhale Duyurusu 2", time: "2 hafta önce" },
    { title: "İhale Duyurusu 3", time: "3 hafta önce" },
    { title: "İhale Duyurusu 4", time: "1 ay önce" },
    { title: "İhale Duyurusu 5", time: "1 ay önce" },
     { title: "İhale Duyurusu 3", time: "3 hafta önce" },
    { title: "İhale Duyurusu 4", time: "1 ay önce" },
    { title: "İhale Duyurusu 5", time: "1 ay önce" },
  ],
  meclis: [
    { title: "Meclis Toplantı Gündemi", time: "2 gün önce" },
    { title: "Komisyon Kararları", time: "1 hafta önce" },
    { title: "Meclis Karar Özeti", time: "2 hafta önce" },
    { title: "Toplantı Kararları", time: "3 hafta önce" },
    { title: "Yeni Gündem Maddesi", time: "1 ay önce" },
  ],
};

const DuyuruSection = () => {
  const [activeTab, setActiveTab] = useState("duyurular");
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  const activeData = useMemo(() => data[activeTab] || [], [activeTab]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setActiveIndex(0);
  };

  const goToSlide = (index) => {
    if (!swiperRef.current) return;
    swiperRef.current.slideToLoop(index);
    setActiveIndex(index);
  };

  return (
    <section className="bg-[#d9dde4] py-12 px-4 ">
      <div className="max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-10 ">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`relative flex items-center gap-3 rounded-[20px] px-6 md:px-8 py-4 md:py-5 font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-[#2e426c] text-white shadow-md"
                    : "bg-white text-[#2e426c] hover:bg-orange-400"
                }`}
              >
                <span className="text-lg md:text-xl">{tab.icon}</span>
                <span className="text-sm md:text-lg">{tab.label}</span>

                {isActive && (
                  <span className="absolute left-1/2 -bottom-3 -translate-x-1/2 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[12px] border-l-transparent border-r-transparent border-t-[#2e426c]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Slider */}
        <Swiper
          key={activeTab}
          modules={[Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            const real = swiper.realIndex ?? 0;
            setActiveIndex(real);
          }}
          spaceBetween={16}
          slidesPerView={1}
          slidesPerGroup={1}
          loop={activeData.length > 1}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              slidesPerGroup: 1,
            },
            1024: {
              slidesPerView: 3,
              slidesPerGroup: 1,
            },
            1280: {
              slidesPerView: 5,
              slidesPerGroup: 1,
            },
          }}
       

        >
          {activeData.map((item, index) => (
            <SwiperSlide key={`${activeTab}-${index}`} >
              <div className="group bg-white rounded-[28px] p-4 flex flex-col flex-1 shadow-sm hover:bg-[#2e426c] hover:shadow-lg hover:-translate-y-1 transition-all duration-300  h-40">
  <div>
                  <h3 className="text-[#314772] text-lg font-semibold leading-snug line-clamp-2  group-hover:text-white transition">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-3 text-[#ff7a1a] text-base md:text-lg">
                  <FaRegCalendarAlt className="w-4 h-4 shrink-0 text-[#314772] group-hover:text-white transition" />
                    <span>{item.time}</span>
                  </div>
                </div>

               <div className="flex justify-end mt-auto">
    <button
      type="button"
      className="w-11 h-11 rounded-full border border-black flex items-center justify-center transition-all duration-300 mt-auto
      group-hover:bg-[#ff7a1a] group-hover:border-[#ff7a1a] group-hover:text-white"
    >
     <FaArrowRight className="w-4 h-4" />
    </button>
  </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom dots = عدد الكروت */}
        <div className="flex items-center justify-center gap-3 mt-2 flex-wrap">
          {activeData.map((_, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to card ${index + 1}`}
                className={`bg-[#ff7a1a] rounded-full transition-all duration-300 ${
                  isActive ? "w-20 h-3" : "w-3 h-3 hover:scale-110"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DuyuruSection;