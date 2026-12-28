# subscriptions/models.py
from django.db import models


class PricingPlan(models.Model):
    name = models.CharField(max_length=50)  # Free, Basic, Pro
    price = models.DecimalField(max_digits=6, decimal_places=2, default=0.00)
    duration_months = models.PositiveIntegerField(default=1)  # 1 ay, 12 ay vb.
    is_popular = models.BooleanField(default=False)

    # Görseldeki her bir satırı (özelliği) True/False olarak yönetmek için:
    features = models.JSONField(
        default=dict,
        help_text="Örn: {'all_courses': true, 'certificate': false, 'offline': false}"
    )

    button_text = models.CharField(max_length=50, default="Get Started Now")

    def __str__(self):
        return self.name