import React from "react";

const Iletisim = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-10 md:gap-16 justify-between items-start ">
      
      {/* MAP */}
 <>
  <div className="w-full md:w-[50%] lg:w-[40%] flex flex-col items-center">

    {/* MAP */}
    <div className="w-full h-[580px] rounded-xl overflow-hidden shadow-md">
      <iframe
        src="https://www.google.com/maps?q=Tatvan+Belediyesi&output=embed"
        className="w-full h-full border-8 border-gray-200"
        loading="lazy"
      ></iframe>
    </div>

    {/* BUTTON */}
  <a
  href="https://www.google.com/maps/dir/?api=1&destination=38.5012,42.2823"
  target="_blank"
  rel="noopener noreferrer"
>
  <button
    type="button"
    className="mt-4 px-8 py-3 rounded-3xl text-white font-semibold 
    bg-blue-400 
    transition-all duration-300 ease-in-out
    hover:bg-blue-600 hover:scale-105 hover:shadow-lg active:scale-95"
  >
    Yol Tarifi Al 🚗
  </button>
</a>

  </div>
</>
      {/* CONTENT */}
      <div className="w-full md:w-[50%] lg:w-[60%]">
        <h1 className="text-4xl font-bold mb-6">
          Tatvan Belediyesi Merkez Binası
        </h1>

        <div className="space-y-6">
          <div className="border-l-8 border-blue-600 bg-gray-50 p-4 rounded-lg shadow-sm  transition-all duration-300 ease-in-out
    hover:scale-105 hover:shadow-lg active:scale-95">
            <h2 className="text-2xl font-semibold">Adres</h2>
            <p className="text-gray-600 text-lg">
              Tatvan Mahallesi Barbaros Caddesi No: 9
            </p>
          </div>

          <div className="border-l-8 border-blue-600 bg-gray-50 p-4 rounded-lg shadow-sm transition-all duration-300 ease-in-out
    hover:scale-105 hover:shadow-lg active:scale-95">
            <h2 className="text-2xl font-semibold">E-posta</h2>
            <p className="text-gray-600 text-lg">admin@tatvan.bel.tr <br />info@tatvan.bel.tr</p>
          </div>

          <div className="border-l-8 border-blue-600 bg-gray-50 p-4 rounded-lg shadow-sm transition-all duration-300 ease-in-out
    hover:scale-105 hover:shadow-lg active:scale-95">
            <h2 className="text-2xl font-semibold">Telefon</h2>
            <p className="text-gray-600 text-lg">tel: 04348275200 <br /> tel: 04348275207 <br />tel: 04348271153 <br />tel: 08504807631 </p>
          </div>

          <div className="border-l-8 border-blue-600 bg-gray-50 p-4 rounded-lg shadow-sm transition-all duration-300 ease-in-out
    hover:scale-105 hover:shadow-lg active:scale-95">
            <h2 className="text-2xl font-semibold">Çalışma Saatleri</h2>
            <p className="text-gray-600 text-lg">
              08:30 - 12:00 <br />
              13:00 - 17:00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Iletisim;