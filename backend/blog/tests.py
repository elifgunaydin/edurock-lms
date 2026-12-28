from django.test import TestCase
from django.contrib.auth import get_user_model
from .models import Category, BlogPost

User = get_user_model()


class BlogPostModelTest(TestCase):
    def setUp(self):
        """
        Her testten önce sanal bir veritabanı oluşturup içine geçici test verileri basar.
        """
        self.user = User.objects.create_user(username="testadmin", password="testpassword123")
        self.category = Category.objects.create(name="Web Geliştirme", slug="web-gelistirme")

        self.post = BlogPost.objects.create(
            title="Django Testleri Nasıl Yazılır?",
            slug="django-testleri-nasil-yazilir",
            author=self.user,
            category=self.category,
            excerpt="Unit testleri yazmak hayat kurtarır.",
            content="Birim testleri, kodun çalışırlığını garanti altına alır."
        )

    def test_blog_post_creation(self):
        """
        Modelin doğru bir şekilde yaratıldığını ve özelliklerini test eder.
        """
        # Obje gerçekten modelin bir örneği mi?
        self.assertTrue(isinstance(self.post, BlogPost))

        # İlişkiler (Foreign Key) doğru bağlandı mı?
        self.assertEqual(self.post.author.username, "testadmin")
        self.assertEqual(self.post.category.name, "Web Geliştirme")

        # Django admin panelinde görünen isminin (__str__) doğru döndüğünü kontrol et
        self.assertEqual(str(self.post), "Django Testleri Nasıl Yazılır?")