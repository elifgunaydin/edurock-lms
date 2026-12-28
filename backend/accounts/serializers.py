from django.contrib.auth import get_user_model
from rest_framework import serializers

# settings.py içinde tanımlı olan özel User modelini dinamik olarak çeker
User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    profile_image = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'profile_image']

    def get_profile_image(self, obj) -> str:
        # 1. Durum: Kullanıcının gerçekten resmi varsa
        if obj.profile_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.profile_image.url)
            return obj.profile_image.url

        # 2. Durum: Resmi yoksa isminden dinamik avatar üret
        if obj.first_name or obj.last_name:
            display_name = f"{obj.first_name}+{obj.last_name}"
        else:
            display_name = obj.username

        return f"https://ui-avatars.com/api/?name={display_name}&background=6342E6&color=fff&size=128"

class RegisterSerializer(serializers.ModelSerializer):
    password_confirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'username', 'email', 'password', 'password_confirm']
        extra_kwargs = {'password': {'write_only': True}}

    def validate(self, data):
        # Şifre eşleşme kontrolü
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError({"password_confirm": "Şifreler eşleşmiyor!"})
        return data

    def create(self, validated_data):
        # Yeni kayıt olan kullanıcıları otomatik olarak öğrenci (is_student=True)
        # ve standart üye (basic) olarak başlatıyoruz.
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            is_student=True,
            is_instructor=False,
            account_tier='basic'
        )
        return user


class InstructorListSerializer(serializers.ModelSerializer):
    # Bu alan veritabanında yok, View tarafında anlık hesaplayıp buraya göndereceğiz
    course_count = serializers.IntegerField(read_only=True)
    profile_image = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id', 'username', 'first_name', 'last_name', 'profile_image', 'course_count',
            'biography', 'facebook_link', 'twitter_link', 'linkedin_link', 'website'
        ]

    def get_profile_image(self, obj) -> str:
        if obj.profile_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.profile_image.url)
            return obj.profile_image.url

        # Eğer resmi yoksa ui-avatars'tan ismine özel harfli görsel üret
        display_name = f"{obj.first_name}+{obj.last_name}" if obj.first_name else obj.username
        return f"https://ui-avatars.com/api/?name={display_name}&background=6342E6&color=fff"