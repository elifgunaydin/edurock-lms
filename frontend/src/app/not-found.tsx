"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import Link from "next/link";

interface ErrorSettings {
  error_title?: string;
  error_description?: string;
  error_image?: string;
}
// Build ederken sorun olmasın diye
export const dynamic = 'force-dynamic';

export default function ErrorPage() {
  const [settings, setSettings] = useState<ErrorSettings>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        // URL DÜZELTİLDİ: araya "maintenance" eklendi
        const res = await fetch(`${API_BASE_URL}/api/v1/maintenance/site-settings/error-page/`);
        if (res.ok) {
          const data = await res.json();
          setSettings(data);
        } else {
          console.error("API'den başarısız yanıt döndü:", res.status);
        }
      } catch (error) {
        console.error("Hata sayfası ayarları çekilemedi:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Backend'den gelen veri, yoksa gösterilecek varsayılan (fallback) metinler
  const title = settings.error_title || "Oooooooooops... It looks like you're lost!";
  const description = settings.error_description || "Oops! The page you are looking for does not exist. It might have been moved or deleted.";
  
  const getImageUrl = (url?: string) => {
    if (!url) return "/assets/images/icon/error__1.png";
    if (url.startsWith("http")) return url;
    return `${API_BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  const imageSrc = getImageUrl(settings.error_image);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-bodyBg-dark z-50 fixed top-0 left-0 w-full">
        <div className="w-90px h-90px border-5px border-t-blue border-r-blue border-b-blue-light border-l-blue-light rounded-full animate-spin-infinit"></div>
      </div>
    );
  }

  return (
    <main className="bg-transparent">
      {/* banner section */}
      <section>
        <div className="bg-lightGrey10 dark:bg-lightGrey10-dark relative z-0 overflow-y-visible py-50px md:py-20 lg:py-100px 2xl:pb-150px 2xl:pt-40.5">
          {/* animated icons */}
          <div>
            <img className="absolute left-0 bottom-0 md:left-[14px] lg:left-[50px] lg:bottom-[21px] 2xl:left-[165px] 2xl:bottom-[60px] animate-move-var z-10" src="/assets/images/herobanner/herobanner__1.png" alt="" />
            <img className="absolute left-0 top-0 lg:left-[50px] lg:top-[100px] animate-spin-slow" src="/assets/images/herobanner/herobanner__2.png" alt="" />
            <img className="absolute right-[30px] top-0 md:right-10 lg:right-[575px] 2xl:top-20 animate-move-var2 opacity-50 hidden md:block" src="/assets/images/herobanner/herobanner__3.png" alt="" />
            <img className="absolute right-[30px] top-[212px] md:right-10 md:top-[157px] lg:right-[45px] lg:top-[100px] animate-move-hor" src="/assets/images/herobanner/herobanner__5.png" alt="" />
          </div>
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">Error Page</h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark hover:text-primaryColor transition-all">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li><span className="text-lg text-blackColor2 dark:text-blackColor2-dark">Error Page</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* error details section */}
      <section>
        <div className="container py-100px">
          <div className="w-full lg:max-w-770px lg:mx-auto text-center">
            {/* Resim backendden gelirse onu, gelmezse varsayılanı gösterir */}
            <img src={imageSrc} alt="404 Error" className="w-full mb-60px" />
            
            {/* Başlık Backend'den gelir */}
            <h3 className="text-size-35 md:text-size-40 lg:text-size-50 leading-10 md:leading-14.5 lg:leading-20 text-blackColor dark:text-blackColor-dark font-bold mb-5" data-aos="fade-up">
              {title}
            </h3>
            
            {/* Açıklama metni Backend'den gelir */}
            <p className="text-lg text-contentColor dark:text-contentColor-dark leading-22px" data-aos="fade-up">
              {description}
            </p>
            
            <div className="mt-50px text-center" data-aos="fade-up">
              <Link href="/" className="text-size-15 font-semibold text-whiteColor bg-primaryColor border border-primaryColor px-43px py-4 hover:text-primaryColor hover:bg-whiteColor rounded inline-block dark:hover:bg-whiteColor-dark dark:hover:text-whiteColor transition-all duration-300">
                Back To Home <i className="icofont-simple-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}