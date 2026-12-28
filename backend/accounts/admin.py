

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth import get_user_model

User = get_user_model()


try:
    admin.site.unregister(User)
except admin.sites.NotRegistered:
    pass


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    """
    Yerleşik UserAdmin sınıfını genişleterek, yeni eklediğimiz
    eğitmen ve sosyal medya alanlarını admin paneline dahil ediyoruz.
    """

    # 1. Kullanıcı Detay/Düzenleme Sayfası İçin Alanları Ekleme
    # Standart fieldsets yapısına dokunmadan, en alta yeni bir başlık açıyoruz
    fieldsets = UserAdmin.fieldsets + (
        ('Eğitmen ve Profil Bilgileri', {
            'fields': (
                'is_instructor',
                'profile_image',
                'biography',
                'facebook_link',
                'twitter_link',
                'linkedin_link',
                'website'
            ),
        }),
    )

    # 2. Yeni Kullanıcı Oluşturma (Add User) Ekranı İçin Alanlar (Opsiyonel)
    # Admin panelinden ilk defa kullanıcı yaratırken bu alanların görünmesini istersen:
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Eğitmen Durumu', {
            'fields': ('is_instructor',),
        }),
    )

    # 3. Kullanıcı Listesi Ekranı (Changelist)
    # Admin panelinde üyeler listelenirken kimin eğitmen olduğunu yan sütunda görebilmek için:
    list_display = ('username', 'email', 'first_name', 'last_name', 'is_instructor', 'is_staff')
    list_filter = ('is_instructor', 'is_staff', 'is_superuser', 'is_active')