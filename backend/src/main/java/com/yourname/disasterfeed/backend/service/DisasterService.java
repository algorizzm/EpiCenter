package com.yourname.disasterfeed.backend.service;

import com.yourname.disasterfeed.backend.model.DisasterEvent;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import javax.net.ssl.HttpsURLConnection;
import javax.net.ssl.SSLContext;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;

@Service
public class DisasterService {

    // Dummy data fallback
    private List<DisasterEvent> getDummyDisasters() {
        List<DisasterEvent> events = new ArrayList<>();

        DisasterEvent e1 = new DisasterEvent();
        e1.setId(1L);
        e1.setTitle("Typhoon Yolanda Hits Leyte");
        e1.setType("Typhoon");
        e1.setLocation("Leyte, Philippines");
        e1.setEventTime(LocalDateTime.of(2013, 11, 8, 6, 0));
        e1.setScrapedAt(LocalDateTime.now());
        e1.setSource("PAGASA (Demo)");
        e1.setSourceUrl("https://www.pagasa.dost.gov.ph");

        DisasterEvent e2 = new DisasterEvent();
        e2.setId(2L);
        e2.setTitle("Magnitude 6.6 Earthquake in Mindanao");
        e2.setType("Earthquake");
        e2.setLocation("Cotabato, Philippines");
        e2.setEventTime(LocalDateTime.of(2021, 10, 16, 11, 30));
        e2.setScrapedAt(LocalDateTime.now());
        e2.setSource("PHIVOLCS (Demo)");
        e2.setSourceUrl("https://earthquake.phivolcs.dost.gov.ph");

        events.add(e1);
        events.add(e2);

        return events;
    }

    // Real scraping method with error handling
    public List<DisasterEvent> getRealDisasters() {
        
        List<DisasterEvent> events = new ArrayList<>();

        try {
            String url = "https://earthquake.phivolcs.dost.gov.ph/";

            disableSSLCertificateChecking();

            Document doc = Jsoup.connect(url)
                .userAgent("Mozilla/5.0")
                .timeout(10_000)
                .get();

            // DEBUG: confirm page loaded
            System.out.println("Page title: " + doc.title());

            Elements rows = doc.select("table tbody tr");

            // DEBUG: how many did we find?
            System.out.println("Found articles: " + rows.size());

            for (Element row : rows) {
                Elements cols = row.select("td");
                if (cols.size() < 6) continue;

                String dateTime = cols.get(0).text();
                String latitude = cols.get(1).text();
                String longitude = cols.get(2).text();
                String depth = cols.get(3).text();
                String magnitude = cols.get(4).text();
                String location = cols.get(5).text();
                System.out.println("Magnitude" + magnitude);

                Double magnitudeValue = null;
                try {
                    magnitudeValue = Double.parseDouble(magnitude);
                } catch (NumberFormatException e) {
                    System.out.println("Could not parse magnitude: " + magnitude);
                }                    
                
                DisasterEvent event = new DisasterEvent();
                event.setTitle("Magnitude " + magnitude + " Earthquake");
                event.setMagnitude(magnitudeValue);
                event.setType("Earthquake");
                event.setLocation(location);
                event.setSource("PHIVOLCS");
                event.setSourceUrl(url);
                event.setEventTime(LocalDateTime.now()); // we’ll parse properly later
                event.setScrapedAt(LocalDateTime.now());

                events.add(event);

                System.out.println("SCRAPED → " + magnitude + " | " + location);
            }

        } catch (Exception e) {
            e.printStackTrace();
            return getDummyDisasters();
        }

        if (events.isEmpty()) {
            System.out.println("NO DATA SCRAPED — FALLING BACK");
            return getDummyDisasters();
        }

        return events;
    }

    private static void disableSSLCertificateChecking() {
    try {
        TrustManager[] trustAllCerts = new TrustManager[]{
            new X509TrustManager() {
                @Override
                public java.security.cert.X509Certificate[] getAcceptedIssuers() {
                    return null;
                }

                @Override
                public void checkClientTrusted(
                        java.security.cert.X509Certificate[] certs,
                        String authType) {
                }

                @Override
                public void checkServerTrusted(
                        java.security.cert.X509Certificate[] certs,
                        String authType) {
                }
            }
        };

    SSLContext sc = SSLContext.getInstance("TLS");
            sc.init(null, trustAllCerts, new java.security.SecureRandom());
            HttpsURLConnection.setDefaultSSLSocketFactory(sc.getSocketFactory());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

}