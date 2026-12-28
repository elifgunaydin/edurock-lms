from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Sponsor(models.Model):
    """
    Etkinlik Sponsorları
    """
    name = models.CharField(max_length=100, verbose_name="Sponsor Adı")
    email = models.EmailField(verbose_name="İletişim E-postası")
    logo = models.ImageField(upload_to='sponsors/', null=True, blank=True, verbose_name="Sponsor Logosu")

    class Meta:
        verbose_name = "Sponsor"
        verbose_name_plural = "Sponsorlar"

    def __str__(self):
        return self.name


class EventCategory(models.Model):
    name = models.CharField(max_length=100, verbose_name="Kategori Adı")
    slug = models.SlugField(unique=True)


    class Meta:
        verbose_name = "Etkinlik Kategorisi"
        verbose_name_plural = "Etkinlik Kategorileri"

    def __str__(self):
        return self.name


class Event(models.Model):
    """
    Ana Etkinlik Modeli
    """
    title = models.CharField(max_length=200, verbose_name="Etkinlik Adı")
    slug = models.SlugField(unique=True)

    # OOP İlişkileri
    instructor = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='instructed_events',
                                   verbose_name="Eğitmen")
    category = models.ForeignKey(EventCategory, on_delete=models.SET_NULL, null=True, related_name='events',
                                 verbose_name="Kategori")
    sponsor = models.ForeignKey(Sponsor, on_delete=models.SET_NULL, null=True, blank=True,
                                related_name='sponsored_events', verbose_name="Sponsor")

    # Etkinlik Detayları
    description = models.TextField(verbose_name="Açıklama")
    benefits = models.TextField(verbose_name="Bize Katkıları", help_text="Madde madde veya düz metin olarak kazanımlar")
    price = models.DecimalField(max_digits=8, decimal_places=2, default=0.00, verbose_name="Fiyat (TL)")

    thumbnail = models.ImageField(upload_to='events_thumbnails/', null=True, blank=True)

    # Zaman ve Mekan
    start_time = models.DateTimeField(verbose_name="Başlangıç Zamanı")
    end_time = models.DateTimeField(verbose_name="Bitiş Zamanı")
    venue = models.CharField(max_length=250, verbose_name="Lokasyon / Mekan")

    # Kapasite Kontrolü (Bonus: Çok şık bir özelliktir)
    capacity = models.PositiveIntegerField(default=50, verbose_name="Kontenjan")

    class Meta:
        ordering = ['start_time']
        verbose_name = "Etkinlik"
        verbose_name_plural = "Etkinlikler"

    def __str__(self):
        return self.title

    @property
    def registered_count(self):
        # Etkinliğe kaç kişinin kaydolduğunu sayar
        return self.registrations.count()


class EventRegistration(models.Model):
    """
    Kayıt İşlemi (Kim Hangi Etkinliğe Ne Zaman Kaydoldu) - Pivot Tablo
    """
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='registrations')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='event_registrations')
    registered_at = models.DateTimeField(auto_now_add=True)

    is_paid = models.BooleanField(default=False)
    # ödeme durumunu, ücretsiz event de olur sonuçta

    class Meta:
        # Bir kullanıcı aynı etkinliğe iki kere kaydolamasın diye:
        unique_together = ('event', 'user')
        verbose_name = "Etkinlik Kaydı"
        verbose_name_plural = "Etkinlik Kayıtları"

    def __str__(self):
        return f"{self.user.username} -> {self.event.title}"