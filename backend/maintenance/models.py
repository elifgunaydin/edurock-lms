from django.db import models

class MaintenanceConfig(models.Model):
    """
    Sitenin bakım modu ayarlarını veritabanından dinamik yönetmek için.
    """
    is_maintenance_mode = models.BooleanField(default=False, verbose_name="Bakım Modu Aktif mi?")
    end_date = models.DateTimeField(verbose_name="Bakım Bitiş Tarihi ve Saati")
    message = models.CharField(
        max_length=250,
        default="We're currently under maintenance, if all goes as planned we'll be back in",
        verbose_name="Bakım Mesajı"
    )

    class Meta:
        verbose_name = "Bakım Modu Ayarı"
        verbose_name_plural = "Bakım Modu Ayarları"

    def __str__(self):
        status = "AKTİF" if self.is_maintenance_mode else "PASİF"
        return f"Bakım Durumu: {status} (Bitiş: {self.end_date})"

class SiteSetting(models.Model):
    """Sitenin dinamik yazıları ve ayarları için genel tablo"""
    key_name = models.CharField(max_length=50, unique=True, verbose_name="Ayar Anahtarı (Örn: error_title)")
    field_value = models.TextField(verbose_name="Metin/Değer")

    class Meta:
        verbose_name = "Site Ayarı"
        verbose_name_plural = "Site Ayarları"

    def __str__(self):
        return self.key_name