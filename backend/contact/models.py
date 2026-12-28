from django.db import models


class ContactMessage(models.Model):
    """
    İletişim sayfasından (contact.html) gelen mesajları tutar.
    """
    name = models.CharField(max_length=150, verbose_name="Ad Soyad")
    email = models.EmailField(verbose_name="E-posta Adresi")
    service_type = models.CharField(max_length=150, blank=True, null=True, verbose_name="Hizmet Türü")
    phone = models.CharField(max_length=20, blank=True, null=True, verbose_name="Telefon Numarası")
    message = models.TextField(verbose_name="Mesaj")

    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Gönderilme Tarihi")
    is_read = models.BooleanField(default=False, verbose_name="Okundu mu?")  # Admin paneli için kullanışlı

    class Meta:
        ordering = ['-created_at']
        verbose_name = "İletişim Mesajı"
        verbose_name_plural = "İletişim Mesajları"

    def __str__(self):
        return f"{self.name} - {self.email}"