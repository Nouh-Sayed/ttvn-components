import React from "react";
import { FaPhone, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

const footerData = [
  {
    title: "Kurumsal",
    links: [
      "Meclis & Encümen",
      "Bahçelievler Yönergeleri",
      "Mali Raporlar",
      "Başkan Yardımcıları",
      "Müdürlükler",
      "Bilgi & Belge",
    ],
  },
  {
    title: "Hizmetlerimiz",
    links: [
      "Genel Hizmetler",
      "Toplum ve Aile Hizmetleri",
      "Diğer Hizmetler",
      "Sık Kullanılan Hizmetler",
      "7/24 Online Doktor",
    ],
  },
  {
    title: "Güncel",
    links: [
      "Haberler",
      "Duyurular",
      "Etkinlikler",
      "Fotoğraf Galerisi",
      "İhaleler",
    ],
  },
  {
    title: "Tatvan",
    links: [
      "Açılış Saatleri",
      "Yasaklar",
      "Enerji Planı",
      "Toplanma Alanları",
      "Nüfus Bilgileri",
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-sky-200 font-semibold text-base/6  pt-16 pb-6 mt-44 ">
      <div className=" mx-auto  px-6">
        {/* GRID */}
        <div className="grid   grid-cols-1 sm:grid-flow-col-1 md:grid-cols-2 lg:grid-cols-10 lg:mx-auto justify-between">

     {/* CONTACT CARD */}
          <div className="   lg:col-span-2 lg:order-5   ">
            <div
              className=" w-full  bg-white rounded-xl mx-auto shadow-lg mt-8 p-5 h-64 relative flex flex-col items-center  justify-between 
"
            >
              {/* المربع الصغير */}
              <div className="bg-slate-50 rounded-xl shadow-md w-36 h-28 absolute bottom-56 left-[50%] -translate-x-1/2 flex flex-col items-center justify-center p-2 group hover:shadow-xl transition">
                <a
                  href="https://tatvan.bel.tr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center"
                >
                  {/* الصورة */}
                  <img
                    src="/images/tatvan-belediyesi-logo.webp"
                    alt="Tatvan Logo"
                    className="w-14 h-14 object-contain transition group-hover:scale-110"
                  />

                  {/* النص */}
                  <p className="text-base/6 font-semibold mt-2 text-center text-gray-800 group-hover:text-blue-600 transition ">
                    Tatvan Belediyesi
                  </p>
                </a>
              </div>

              <h2 className="text-xl font-serif mt-8 text-gray-900 ">
                Tatvan Belediyesi
              </h2>
              {/* Phone */}
              <a href="tel:87645845" className="flex items-start gap-3 group">
                <FaPhone className="text-blue-600 text-4xl p-2 rounded-full bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition duration-300" />
                <span className="text-base font-medium text-gray-800 group-hover:text-blue-600 transition">
                  876 45 845
                </span>
              </a>

              {/* Address */}
              <div className="flex items-start gap-3 group">
                <FaMapMarkerAlt className="text-blue-600 text-4xl p-2 rounded-full bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition duration-300 mt-1" />
                <span className="text-base/6 font-semibold  text-gray-700 leading-relaxed">
                  Tatvan Mahallesi Barbaros Caddesi No: 9
                  <br />
                  Tatvan / Bitlis
                </span>
              </div>

              {/* Email */}
              <a
                href="mailto:bilgi@tatvan.bel.tr"
                className="flex items-center gap-3 group"
              >
                <FaEnvelope className="text-blue-600 text-4xl p-2 rounded-full bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition duration-300" />
                <span className="text-base/6 font-semibold  text-gray-800 group-hover:text-blue-600 transition">
                  bilgi@tatvan.bel.tr
                </span>
              </a>
            </div>
          </div>

          {/* LINKS */}
          {footerData.map((section, i) => (
            <div className=" lg:col-span-2" key={i}>
              <h3 className="font-bold mb-4 text-gray-900">{section.title}</h3>
              <ul className="space-y-2 text-sm">
                {section.links.map((link, index) => (
                  <li
                    key={index}
                    className="hover:text-blue-700  text-base/6 font-semibold cursor-pointer transition"
                  >
                    • {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
     
        </div>
        {/* BOTTOM */}
        <div className="border-t mt-10 pt-4 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© 2025 Tatvan Belediyesi. Tüm Hakları Saklıdır.</p>
          <p className="text-gray-500">design by nouh</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
