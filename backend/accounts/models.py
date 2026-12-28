
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    # Kullanıcı rollerini belirliyoruz
    is_instructor = models.BooleanField(default=False, verbose_name="Eğitmen mi?")
    is_student = models.BooleanField(default=False, verbose_name="Öğrenci mi?")
    biography = models.TextField(blank=True, null=True, verbose_name="Biyografi")
    facebook_link = models.URLField(blank=True, null=True, verbose_name="Facebook Profil Linki")
    twitter_link = models.URLField(blank=True, null=True, verbose_name="Twitter (X) Profil Linki")
    linkedin_link = models.URLField(blank=True, null=True, verbose_name="LinkedIn Profil Linki")
    website = models.URLField(blank=True, null=True, verbose_name="Kişisel Web Sitesi")
    phone_number = models.CharField(max_length=20, blank=True, null=True, verbose_name="Telefon Numarası")
    expert = models.CharField(max_length=100, blank=True, null=True, verbose_name="Uzmanlık/Meslek")

    # Abonelik Tipleri (Groups yerine burada tutuyoruz)
    ACCOUNT_TIERS = [
        ('visitor', 'Ziyaretçi'),
        ('basic', 'Standart Üye'),
        ('pro', 'Pro Üye'),
    ]
    account_tier = models.CharField(
        max_length=10,
        choices=ACCOUNT_TIERS,
        default='visitor'
    )

    # Profil bilgileri (EduRock arayüzündeki ihtiyaçlar için)
    profile_image = models.ImageField(upload_to='profiles/', null=True, blank=True)
    bio = models.TextField(max_length=500, blank=True)

    def __str__(self):
        return self.username


class InstructorProfile(models.Model):
    # Her eğitmenin ek detayları (uzmanlık alanı vb.) için ayrı bir profil
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='instructor_profile')
    specialty = models.CharField(max_length=100, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0.0)

    def __str__(self):
        return f"Eğitmen: {self.user.get_full_name() or self.user.username}"


class Notification(models.Model):
    """Aadmin panaelinde sağ alt köşede yer alan 'Notifications' alanı için"""
    NOTIFICATION_TYPES = (
        ('resume', 'Resume Updated'),
        ('password', 'Password Changed'),
        ('success', 'Account Created/Success'),
        ('course', 'Course Update'),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=255)
    icon_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPES, default='success')
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.title}"


class Message(models.Model):
    """ 'Message' sekmesi ve bildirim sayısı için"""
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sent_messages')
    receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name='received_messages')
    subject = models.CharField(max_length=255, blank=True, null=True)
    body = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.sender.username} -> {self.receiver.username}"

