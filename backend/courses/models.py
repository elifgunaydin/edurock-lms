
# Create your models here.

from django.conf import settings
from django.db import models
from django.contrib.auth.models import User


class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name


class Course(models.Model):
    title = models.CharField(max_length=250)
    slug = models.SlugField(unique=True)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='courses')

    # Eğitmen
    instructor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='courses',
        limit_choices_to={'is_instructor': True}  # Sadece eğitmenlerin seçilmesini sağlar
    )

    thumbnail = models.ImageField(upload_to='course_thumbnails/')
    lesson_count = models.PositiveIntegerField(default=0)
    duration = models.PositiveIntegerField(help_text="Toplam süreyi dakika cinsinden girin (Örn: 1.5 saat için 90)")

    price = models.DecimalField(max_digits=6, decimal_places=2)  # Örn: 32.00
    old_price = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    is_free = models.BooleanField(default=False)

    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0.00)
    review_count = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    description = models.TextField(blank=True, help_text="Kurs açıklaması")
    outcomes = models.JSONField(default=list, help_text="Bu kursta ne öğreneceksiniz? (Liste)")
    requirements = models.JSONField(default=list, help_text="Gereksinimler (Liste)")
    level = models.CharField(max_length=20, choices=[('Beginner', 'Başlangıç'), ('Intermediate', 'Orta'), ('Expert', 'İleri')], default='Beginner')
    language = models.CharField(max_length=30, default="Turkish")
    last_update = models.DateField(auto_now=True)

    def __str__(self):
        return self.title


class Review(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='reviews')
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    rating = models.PositiveSmallIntegerField(default=5) # 1-5 arası yıldız
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.course.title} ({self.rating} Yıldız)"


class CourseComment(models.Model):
    """
    Kurs sayfasının en altındaki düz yorumlar (Yıldızsız)
    """
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='course_comments')
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies',
                               verbose_name="Üst Yorum")

    # Formdaki alanlar
    name = models.CharField(max_length=100, verbose_name="İsim")
    email = models.EmailField(verbose_name="E-posta")
    number = models.CharField(max_length=20, blank=True, null=True, verbose_name="Telefon Numarası")
    website = models.URLField(blank=True, null=True, verbose_name="Web Sitesi")
    message = models.TextField(verbose_name="Yorum/Mesaj")

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.course.title}"


class CourseSection(models.Model):
    """Akordeon başlıkları (Örn: Lesson #01, Lesson #02)"""
    course = models.ForeignKey(Course, related_name='sections', on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0, help_text="Sıralama")

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f"{self.course.title} - {self.title}"


class LessonItem(models.Model):
    """Akordeon içindeki asıl içerikler (Video, Doküman, Quiz, Ödev)"""
    ITEM_TYPES = (
        ('video', 'Video Lesson'),
        ('material', 'Course Material'),
        ('quiz', 'Quiz'),
        ('assignment', 'Assignment'),
    )

    section = models.ForeignKey(CourseSection, related_name='items', on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    item_type = models.CharField(max_length=20, choices=ITEM_TYPES, default='video')
    duration = models.PositiveIntegerField(help_text="Dakika", default=0)
    is_preview = models.BooleanField(default=False, help_text="Önizleme dersi mi?")
    order = models.PositiveIntegerField(default=0)

    # --- VİDEO İÇİN ALANLAR ---
    video_url = models.URLField(blank=True, null=True, help_text="YouTube/Vimeo Linki")

    # --- MATERYAL İÇİN ALANLAR ---
    content = models.TextField(blank=True, null=True, help_text="Materyal metni (HTML destekli)")

    # --- ÖDEV İÇİN ALANLAR ---
    total_marks = models.PositiveIntegerField(blank=True, null=True, default=100)
    assignment_file = models.FileField(upload_to='assignments/files/', blank=True, null=True)

    # --- QUİZ İÇİN ALANLAR ---
    quiz_time_limit = models.PositiveIntegerField(blank=True, null=True, help_text="Dakika cinsinden süre")
    quiz_attempts = models.PositiveIntegerField(blank=True, null=True, default=1)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f"{self.item_type.upper()} - {self.title}"


# --- QUİZ DESTEK TABLOLARI ---

class QuizQuestion(models.Model):
    lesson_item = models.ForeignKey(LessonItem, related_name='questions', on_delete=models.CASCADE)
    text = models.CharField(max_length=500, verbose_name="Soru Metni")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']


class QuizOption(models.Model):
    question = models.ForeignKey(QuizQuestion, related_name='options', on_delete=models.CASCADE)
    text = models.CharField(max_length=200, verbose_name="Şık Metni")
    is_correct = models.BooleanField(default=False, verbose_name="Doğru Cevap mı?")


# --- ÖDEV TESLİM TABLOSU (Assignment Submission) ---

class AssignmentSubmission(models.Model):
    lesson_item = models.ForeignKey(LessonItem, related_name='submissions', on_delete=models.CASCADE)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    email = models.EmailField(help_text="Görseldeki email inputu için")
    content = models.TextField(blank=True, null=True, help_text="Görseldeki Assignment Content alanı")
    submitted_file = models.FileField(upload_to='assignments/submissions/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)


class CourseEnrollment(models.Model):
    """
    Kullanıcı (Öğrenci) ile Kurs arasındaki satın alma/kayıt ilişkisi.
    """
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='enrollments')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='enrolled_students')
    enrolled_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True, help_text="Kullanıcının kursa erişimi aktif mi?")

    class Meta:
        unique_together = ('user', 'course') # Bir kullanıcı bir kursa sadece bir kez kayıt olabilir
        verbose_name = "Kurs Kaydı"
        verbose_name_plural = "Kurs Kayıtları"

    def __str__(self):
        return f"{self.user.username} -> {self.course.title}"


class UserLessonProgress(models.Model):
    """
    Kullanıcının kurs içindeki hangi ders öğesini (video, materyal, quiz)
    tamamladığını izleyen model.
    """
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='lesson_progresses')
    lesson_item = models.ForeignKey(LessonItem, on_delete=models.CASCADE, related_name='user_progresses')
    is_completed = models.BooleanField(default=False, verbose_name="Tamamlandı mı?")
    completed_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('user', 'lesson_item')
        verbose_name = "Ders İlerlemesi"
        verbose_name_plural = "Ders İlerleme Kayıtları"

    def __str__(self):
        return f"{self.user.username} - {self.lesson_item.title} ({'Tamamlandı' if self.is_completed else 'Kaldı'})"


class Notice(models.Model):
    """Admin panelinde sol alt köşede yer alan 'Notice Board' alanı için"""
    title = models.CharField(max_length=200, blank=True, null=True)
    content = models.TextField(help_text="Duyuru metni (Lorem ipsum...)")
    image = models.ImageField(upload_to='notices/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Duyuru: {self.created_at.strftime('%Y-%m-%d')}"


class CourseTraffic(models.Model):
    """Admin panelindeki Çizgi ve Donut Grafikleri (Traffic) için"""
    TRAFFIC_SOURCES = (
        ('direct', 'Direct'),
        ('referral', 'Referral'),
        ('organic', 'Organic'),
    )

    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='traffic_stats')
    date = models.DateField(auto_now_add=True)
    views = models.PositiveIntegerField(default=1)
    source = models.CharField(max_length=20, choices=TRAFFIC_SOURCES, default='direct')

    class Meta:
        verbose_name = "Kurs Trafiği"
        verbose_name_plural = "Kurs Trafikleri"

    def __str__(self):
        return f"{self.course.title} - {self.date} ({self.views} views)"


class Order(models.Model):
    """'Total Earning' istatistiğini hesaplamak için"""
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    course = models.ForeignKey(Course, on_delete=models.SET_NULL, null=True)
    amount_paid = models.DecimalField(max_digits=8, decimal_places=2, help_text="O anki satın alma fiyatı")
    created_at = models.DateTimeField(auto_now_add=True)
    is_successful = models.BooleanField(default=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Sipariş #{self.id} - {self.amount_paid} TL"


class Wishlist(models.Model):
    """'Wishlist' sekmesi için"""
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='wishlists')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='wishlisted_by')
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'course') # Bir kurs sadece 1 kere favoriye eklenebilir
        ordering = ['-added_at']


class QuizAttempt(models.Model):
    """'My Quiz Attempts' sekmesi için"""
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='quiz_attempts')
    quiz = models.ForeignKey(LessonItem, on_delete=models.CASCADE, limit_choices_to={'item_type': 'quiz'})
    score = models.PositiveIntegerField(default=0, help_text="Alınan Puan")
    total_questions = models.PositiveIntegerField(default=0)
    is_passed = models.BooleanField(default=False)
    attempted_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-attempted_at']


class Certificate(models.Model):
    """Öğrenci dashboard'u üst kısmında yazan '8 Certificate' alanı için"""
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='certificates')
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    certificate_id = models.CharField(max_length=100, unique=True, help_text="Sertifika doğrulama kodu")
    issued_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'course') # Bir kurs için bir sertifika
