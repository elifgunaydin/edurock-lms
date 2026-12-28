"use client"; // Bunun bir istemci bileşeni olduğunu Next.js'e söylüyoruz

import { useEffect } from "react";
import { ApplicationInsights } from "@microsoft/applicationinsights-web";

export default function AppInsights() {
  useEffect(() => {
    // Bağlantı bilgisi tanımlı değilse izleme kapalı kalır
    const connectionString = process.env.NEXT_PUBLIC_APPINSIGHTS_CONNECTION_STRING;
    if (!connectionString) return;

    const appInsights = new ApplicationInsights({
      config: {
        connectionString,
        enableAutoRouteTracking: true, // Next.js'te sayfalar arası geçişi otomatik yakalar
      },
    });

    appInsights.loadAppInsights();
    appInsights.trackPageView(); // Sayfa yüklenme ve kullanıcı davranışı için [cite: 35, 36]
  }, []);

  return null; // Arayüzde hiçbir şey göstermeyecek, sadece arka planda çalışacak
}