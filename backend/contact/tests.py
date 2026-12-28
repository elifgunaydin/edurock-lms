from rest_framework.test import APITestCase
from rest_framework import status
from django.urls import reverse
from .models import ContactMessage


class ContactAPITests(APITestCase):
    def test_create_contact_message_success(self):
        """
        Geçerli verilerle POST isteği atıldığında mesajın
        veritabanına (201 Created) başarıyla kaydedildiğini test eder.
        """
        url = reverse('contact-submit')  # urls.py'daki name='contact-submit' kısmını bulur
        data = {
            "name": "Test Kullanıcı",
            "email": "kullanici@test.com",
            "service_type": "Yazılım Danışmanlığı",
            "phone": "5551234567",
            "message": "Sistem mimarisi test ediliyor."
        }

        response = self.client.post(url, data, format='json')

        # 1. Beklenen HTTP statü kodunu döndü mü?
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        # 2. Veritabanına gerçekten 1 satır eklendi mi?
        self.assertEqual(ContactMessage.objects.count(), 1)

        # 3. Eklenen verinin içeriği doğru mu?
        self.assertEqual(ContactMessage.objects.get().name, "Test Kullanıcı")

    def test_create_contact_message_invalid(self):
        """
        Eksik veri gönderildiğinde API'ın 400 Bad Request döndüğünü test eder.
        """
        url = reverse('contact-submit')
        data = {
            "name": "Eksik Kullanıcı"
            # E-posta ve mesaj bilerek gönderilmiyor
        }

        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)