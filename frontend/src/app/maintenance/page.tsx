"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";

export default function MaintenancePage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Varsayılan hedef tarih (Eğer API hata verirse HTML'deki orijinal tarihi kullanır)
    let targetDate = new Date("2025/06/01T00:00:00").getTime();

    const fetchMaintenanceStatus = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/v1/maintenance/status/`, {
          cache: "no-store"
        });
        if (res.ok) {
          const data = await res.json();
          // API'den dönen JSON içerisinde sayaç tarihi hangi isimle geliyorsa ona göre ayarla.
          // (Örn: data.end_date, data.target_date vb. API'ne göre end_date olarak varsaydım)
          if (data && data.end_date) {
            targetDate = new Date(data.end_date).getTime();
          }
        }
      } catch (error) {
        console.error("Bakım durumu çekilemedi:", error);
      }
    };

    fetchMaintenanceStatus();

    // Geri sayım mantığı (Her 1 saniyede bir güncellenir)
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Sayıların her zaman 2 haneli görünmesi için (Örn: 9 yerine 09)
  const formatTime = (time: number) => {
    return time < 10 ? `0${time}` : time;
  };

  return (
    <main className="bg-transparent">
      <section>
        <div className="container w-screen h-screen flex flex-col items-center justify-center text-center">
          <div>
            <h5 className="text-size-28 font-bold mb-15px text-blackColor dark:text-blackColor-dark leading-1.2">
              Sorry, We are
            </h5>
            <h1 className="text-size-40 3xl:text-size-100 font-bold mb-15px text-blackColor dark:text-blackColor-dark leading-1.2">
              Under Maintenance
            </h1>
            <p className="text-contentColor dark:text-contentColor-dark">
              We're currently under maintenance, if all goes as planned we'll be back in
            </p>
          </div>
          
          <div className="countdown flex gap-5 md:gap-10 items-center mt-50px">
            {/* Gün */}
            <div className="w-15 h-15 md:w-70px md:h-70px lg:w-20 lg:h-20 3xl:w-30 3xl:h-30 bg-primaryColor text-whiteColor rounded-lg2 flex flex-col items-center justify-center">
              <p className="count text-size-15 md:text-lg lg:text-xl 3xl:text-size-40 md:mb-10px">
                {formatTime(timeLeft.days)}
              </p>
              <span className="text-sm md:text-xl">Days</span>
            </div>
            
            {/* Saat */}
            <div className="w-15 h-15 md:w-70px md:h-70px lg:w-20 lg:h-20 3xl:w-30 3xl:h-30 bg-primaryColor text-whiteColor rounded-lg2 flex flex-col items-center justify-center">
              <p className="count text-size-15 md:text-lg lg:text-xl 3xl:text-size-40 md:mb-10px">
                {formatTime(timeLeft.hours)}
              </p>
              <span className="text-sm md:text-xl">Hrs</span>
            </div>
            
            {/* Dakika */}
            <div className="w-15 h-15 md:w-70px md:h-70px lg:w-20 lg:h-20 3xl:w-30 3xl:h-30 bg-primaryColor text-whiteColor rounded-lg2 flex flex-col items-center justify-center">
              <p className="count text-size-15 md:text-lg lg:text-xl 3xl:text-size-40 md:mb-10px">
                {formatTime(timeLeft.minutes)}
              </p>
              <span className="text-sm md:text-xl">Min</span>
            </div>
            
            {/* Saniye */}
            <div className="w-15 h-15 md:w-70px md:h-70px lg:w-20 lg:h-20 3xl:w-30 3xl:h-30 bg-primaryColor text-whiteColor rounded-lg2 flex flex-col items-center justify-center">
              <p className="count text-size-15 md:text-lg lg:text-xl 3xl:text-size-40 md:mb-10px">
                {formatTime(timeLeft.seconds)}
              </p>
              <span className="text-sm md:text-xl">Sec</span>
            </div>
          </div>
          
        </div>
      </section>
    </main>
  );
}