from django.test import TestCase

# Create your tests here.
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from django.contrib.auth import get_user_model
from .models import Course, Category, CourseComment

User = get_user_model()


class CourseApiTests(APITestCase):
    def setUp(self):
        # Testler için her seferinde sıfırdan geçici veri oluşturulur
        self.user = User.objects.create_user(username='test_instructor', password='password123', is_instructor=True)
        self.category = Category.objects.create(name='Test Category', slug='test-cat')
        self.course = Course.objects.create(
            title='Test Course',
            slug='test-course',
            category=self.category,
            instructor=self.user,
            duration=90,
            price=50.00
        )
        self.url = reverse('course-list')

    def test_get_course_list(self):
        """Kurs listesi API'sının 200 OK döndüğünü ve doğru formatta geldiğini test eder"""
        response = self.client.get(self.url)

        # HTTP durum kodunun 200 (Success) olduğunu kontrol et
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        # API'dan dönen verinin içinde "1 hr 30 min" yazıyor mu? Serializer testi
        self.assertEqual(response.data[0]['duration'], "1 hr 30 min")
        print("\n[BAŞARILI] Serializer süreyi doğru formatladı.")

    def test_course_title_in_api(self):
        """Dönen veride kurs başlığının doğruluğunu test eder"""
        response = self.client.get(self.url)
        self.assertEqual(response.data[0]['title'], 'Test Course')


class CourseAndCommentTests(TestCase):
    def setUp(self):
        # 1. Testler için sahte veri (Mock Data) hazırlığı
        self.instructor = User.objects.create_user(
            username='test_hoca',
            email='hoca@test.com',
            password='testpassword',
            is_instructor=True
        )

        self.category = Category.objects.create(name='Yazılım', slug='yazilim')

        self.course = Course.objects.create(
            title='Test Kursu',
            slug='test-kursu',
            category=self.category,
            instructor=self.instructor,
            duration=150,  # 150 dakika
            price=50.00
        )

        self.main_comment = CourseComment.objects.create(
            course=self.course,
            name='Test Kullanıcı',
            email='kullanici@test.com',
            message='Ana yorum: Bu kurs harika!'
        )

    def test_course_creation_and_relations(self):
        """Kursun doğru yaratıldığını ve eğitmen/kategori bağlarını test eder."""
        self.assertEqual(Course.objects.count(), 1)
        self.assertEqual(self.course.category.name, 'Yazılım')
        self.assertEqual(self.course.instructor.username, 'test_hoca')

    def test_nested_comment_system(self):
        """İç içe yorum mimarisinin (parent-replies) doğru çalışıp çalışmadığını test eder."""
        # Ana yoruma bir cevap yazıyoruz
        reply_comment = CourseComment.objects.create(
            course=self.course,
            parent=self.main_comment,  # Üst yorum olarak main_comment'i bağladık!
            name='Misafir',
            email='misafir@test.com',
            message='Cevap: Kesinlikle katılıyorum.'
        )

        # Veritabanında toplam 2 yorum olmalı
        self.assertEqual(CourseComment.objects.count(), 2)

        # Ana yorumun alt cevapları (replies) arasında bu yeni yorum olmalı
        self.assertIn(reply_comment, self.main_comment.replies.all())

        # Cevabın ebeveyni, ana yorum olmalı
        self.assertEqual(reply_comment.parent, self.main_comment)