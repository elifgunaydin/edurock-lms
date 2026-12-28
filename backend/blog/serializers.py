from rest_framework import serializers
from .models import BlogPost, Category, Comment
from django.contrib.auth import get_user_model
from accounts.serializers import UserSerializer
from drf_yasg.utils import swagger_serializer_method

User = get_user_model()

class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['name', 'slug']


class CommentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    # Bu yoruma ait alt yorumları (cevapları) dinamik olarak çekecek
    replies = serializers.SerializerMethodField()

    class Meta:
        model = Comment
        fields = ['id', 'user', 'content', 'parent', 'replies', 'created_at']

    @swagger_serializer_method(serializer_or_field=serializers.ListField(child=serializers.CharField()))
    def get_replies(self, obj):
        # Eğer bu yorumun alt cevapları varsa, yine aynı CommentSerializer'ı çağırıp JSON'a çevirir (Recursive mantık)
        if obj.replies.exists():
            return CommentSerializer(obj.replies.all(), many=True, context=self.context).data
        return []


class BlogPostSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)  # Yazar bilgilerini nesne olarak gömsün
    category = BlogCategorySerializer(read_only=True)  # Kategori bilgilerini gömsün
    comments = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'slug', 'author', 'category', 'image', 'excerpt', 'content', 'comment_count',
                  'comments', 'created_at']

    def get_comments(self, obj)->list:
        # parent__isnull=True diyerek sadece en üst seviyedeki ana yorumları alıyoruz.
        # Alt cevaplar zaten bu ana yorumların 'replies' kısmının içinde otomatik gelecek.
        top_level_comments = obj.comments.filter(parent__isnull=True)
        return CommentSerializer(top_level_comments, many=True, context=self.context).data