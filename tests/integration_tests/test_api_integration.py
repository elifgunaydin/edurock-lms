import os

import pytest
import requests

BASE_URL = os.environ.get("TEST_API_URL", "http://localhost:8000/api")
WAIT_TIME = 60

class TestApiIntegration:
    """
    Proje Gereksinimlerini Karşılayan Tam Kapsamlı Entegrasyon Testleri
    (Veri Çekme, Kimlik Doğrulama, Güvenlik ve Form Akışları)
    """

    def test_1_database_data_fetching(self):
        """Senaryo 1: Kurslar listesi (GET) API üzerinden başarılı bir şekilde çekiliyor mu?"""
        url = f"{BASE_URL}/v1/courses/"
        try:
            response = requests.get(url, timeout=WAIT_TIME)
            assert response.status_code == 200, f"API Çöktü! Status: {response.status_code}"
            
            data = response.json()
            assert isinstance(data, list), "Gelen veri bir liste formatında değil!"
        except requests.exceptions.RequestException as e:
            pytest.fail(f"Bağlantı hatası: {e}")

    def test_2_invalid_login_rejected(self):
        """Senaryo 2 (Negatif Test): Yanlış kullanıcı bilgileri kesinlikle reddediliyor mu?"""
        url = f"{BASE_URL}/v1/accounts/login/"
        payload = {"username": "admin", "password": "yanlissifre_test"}

        try:
            response = requests.post(url, json=payload, timeout=WAIT_TIME)
            # Sistemin yanlış şifreye 200 dönmemesi güvenlik için kritiktir!
            assert response.status_code in [400, 401], f"Güvenlik Açığı! Yanlış şifreye verilen yanıt: {response.status_code}"
        except requests.exceptions.RequestException as e:
            pytest.fail(f"Bağlantı hatası: {e}")

    def test_3_protected_route_security(self):
        """Senaryo 3 (Güvenlik): Token olmadan Dashboard uç noktasına erişim engelleniyor mu?"""
        url = f"{BASE_URL}/v1/accounts/dashboard/"
        
        try:
            # Authorization header (Token) BİLEREK gönderilmiyor
            response = requests.get(url, timeout=WAIT_TIME)
            # Sistemin yetkisiz erişimi engellediğini kanıtlıyoruz
            assert response.status_code in [401, 403], f"Güvenlik İhlali! Yetkisiz erişime izin verildi: {response.status_code}"
        except requests.exceptions.RequestException as e:
            pytest.fail(f"Bağlantı hatası: {e}")

    def test_4_register_endpoint_is_active(self):
        """Senaryo 4: Kayıt olma (Register) uç noktası ayakta mı ve doğru yanıt veriyor mu?"""
        url = f"{BASE_URL}/v1/accounts/register/"
        payload = {
            "first_name": "Test",
            "last_name": "Kullanici",
            "username": "api_test_user",
            "email": "apitest@example.com",
            "password": "TestPassword123!",
            "password_confirm": "TestPassword123!"
        }

        try:
            response = requests.post(url, json=payload, timeout=WAIT_TIME)
            # 201 (Başarıyla Oluşturuldu) veya 400 (Kullanıcı zaten var) dönmesi API'nin çalıştığını gösterir
            assert response.status_code in [201, 400], f"Register API çalışmıyor! Status: {response.status_code}"
        except requests.exceptions.RequestException as e:
            pytest.fail(f"Bağlantı hatası: {e}")

    def test_5_contact_form_integration(self):
        """Senaryo 5: İletişim formu verisi Backend'e başarıyla iletiliyor mu?"""
        # Eski ve çalışan doğru adrese geri döndük
        url = f"{BASE_URL}/v1/contact/submit/"
        payload = {
            "name": "Entegrasyon Testi",
            "email": "test@example.com",
            "subject": "API Kontrolü",
            "message": "Sistem veri akışı kontrolü."
        }

        try:
            response = requests.post(url, json=payload, timeout=WAIT_TIME)
            assert response.status_code in [200, 201], f"İletişim kaydedilemedi! Status: {response.status_code}"
        except requests.exceptions.RequestException as e:
            pytest.fail(f"Bağlantı hatası: {e}")