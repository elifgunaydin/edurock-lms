from rest_framework.test import APITestCase
from rest_framework import status
from django.urls import reverse
from .models import SiteSetting


class ErrorPageSettingsTests(APITestCase):
    def setUp(self):
        # Bu URL name'i maintenance/urls.py dosyasında verdiğimiz 'error-page' ismidir.
        self.url = reverse('error-page')

    def test_fallback_values_when_db_empty(self):
        """
        Senaryo 1: Veritabanında hiçbir ayar yokken API'nin çökmediğini
        ve varsayılan (fallback) değerleri başarıyla döndüğünü test eder.
        """
        response = self.client.get(self.url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Veritabanı boşken bizim yazdığımız default başlık gelmeli
        self.assertEqual(response.data['error_title'], "Oops... It looks like you're lost!")

    def test_db_values_override_fallback(self):
        """
        Senaryo 2: Veritabanına admin tarafından bir değer girildiğinde,
        varsayılan değerlerin ezilip gerçek verinin döndüğünü test eder.
        """
        # Veritabanına test amaçlı sahte veri ekliyoruz
        SiteSetting.objects.create(key_name="error_title", field_value="Jüri Sunumu Kurtarıldı!")

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Artık default değer değil, veritabanındaki değer gelmeli
        self.assertEqual(response.data['error_title'], "Jüri Sunumu Kurtarıldı!")