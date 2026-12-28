from django.db import models

# Create your models here.
from django.db import models
from django.contrib.auth import get_user_model
from ckeditor.fields import RichTextField

# Eğer özel bir User modeli yazmadıysanız, Django'nun varsayılan User'ını çeker
User = get_user_model()


class Category(models.Model):
    """
    Sidebar'daki Kategoriler
    """
    name = models.CharField(max_length=100, verbose_name="Kategori Adı")
    slug = models.SlugField(unique=True, help_text="URL'de görünecek isim (örn: mobile-set)")

    class Meta:
        verbose_name = "Kategori"
        verbose_name_plural = "Kategoriler"

    def __str__(self):
        return self.name


class BlogPost(models.Model):
    """
    Ana Blog Yazısı Modeli (blogs.html ve blog-details.html için)
    """
    title = models.CharField(max_length=250, verbose_name="Başlık")
    slug = models.SlugField(unique=True, max_length=250)

    # OOP İlişkisi: Bir yazının bir yazarı olur (User modelinden miras/ilişki)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='blog_posts', verbose_name="Yazar")

    # OOP İlişkisi: Bir yazının bir kategorisi olur
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='posts',
                                 verbose_name="Kategori")

    # Resim dosyası. (Azure'da statik dosya tutmak şimdilik zorlayabilir, o yüzden URLField veya ImageField kullanabilirsin)
    image = models.ImageField(upload_to='blog_images/', null=True, blank=True, verbose_name="Kapak Fotoğrafı")

    excerpt = models.TextField(max_length=500, verbose_name="Kısa Özet",
                               help_text="blogs.html listesinde görünecek kısa metin")
    content = RichTextField(verbose_name="Tam İçerik")

    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Oluşturulma Tarihi")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Güncellenme Tarihi")

    class Meta:
        ordering = ['-created_at']  # En yeni yazılar en üstte çıksın
        verbose_name = "Blog Yazısı"
        verbose_name_plural = "Blog Yazıları"

    def __str__(self):
        return self.title

    # Yorum sayısını frontend'e hazır göndermek için (0 Comments kısmı)
    # @property bunun direkt derlemede çalışmasını engeller, çağrıldığında çalışır
    @property
    def comment_count(self)->int:
        return self.comments.count()


class Comment(models.Model):
    post = models.ForeignKey(BlogPost, on_delete=models.CASCADE, related_name='comments')
    user = models.ForeignKey(User, on_delete=models.CASCADE)

    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies',
                               verbose_name="Üst Yorum")

    content = models.TextField(verbose_name="Yorum")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']  # Eski yorumlar ve ana yorumlar üstte çıksın

    def __str__(self):
        return f"{self.user.username} - {self.post.title}"