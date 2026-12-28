from django.contrib import admin
from .models import MaintenanceConfig, SiteSetting


@admin.register(MaintenanceConfig)
class MaintenanceConfigAdmin(admin.ModelAdmin):
    list_display = ('is_maintenance_mode', 'end_date')

    # Pratik bir kısıtlama: Panelden yanlışlıkla 10 tane bakım ayarı oluşturulmasın, tek satır yetsin
    def has_add_permission(self, request):
        if MaintenanceConfig.objects.exists():
            return False
        return True

@admin.register(SiteSetting)
class SiteSettingAdmin(admin.ModelAdmin):
    list_display = ('key_name', 'field_value')
    search_fields = ('key_name',)