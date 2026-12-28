from rest_framework.test import APITestCase
from rest_framework import status
from django.contrib.auth import get_user_model

User = get_user_model()


class AuthenticationTests(APITestCase):
    def setUp(self):
        # Testler başlamadan önce sanal bir veritabanında sahte bir öğrenci yaratıyoruz
        self.user = User.objects.create_user(
            username='teststudent',
            email='student@test.com',
            password='strongpassword123',
            is_student=True
        )
        # Senin frontend'den istek attığın login API adresi
        self.login_url = '/api/v1/accounts/login/'

    def test_successful_login_returns_token(self):
        """
        Senaryo 1: Doğru kullanıcı adı ve şifre ile giriş yapıldığında
        sistemin 200 OK döndüğünü ve JSON içinde 'token' verdiğini test eder.
        """
        data = {
            'username': 'teststudent',
            'password': 'strongpassword123'
        }
        response = self.client.post(self.login_url, data)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('token', response.data)
        self.assertEqual(response.data['username'], 'teststudent')
        self.assertTrue(response.data['is_student'])

    def test_failed_login_returns_401(self):
        """
        Senaryo 2: Yanlış şifre girildiğinde sistemin token vermeyip
        401 Unauthorized hatası fırlattığını test eder.
        """
        data = {
            'username': 'teststudent',
            'password': 'wrongpassword'
        }
        response = self.client.post(self.login_url, data)

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertIn('error', response.data)