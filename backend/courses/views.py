from django.shortcuts import render

# Create your views here.
from rest_framework import generics, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Course, Review, CourseComment, CourseEnrollment
from .serializers import CourseListSerializer, CourseDetailSerializer, ReviewSerializer, CourseCommentSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny ,IsAuthenticated
from django.db.models import Count, Q
from drf_spectacular.utils import extend_schema
from drf_spectacular.types import OpenApiTypes


class CourseListView(generics.ListAPIView):
    queryset = Course.objects.all().order_by('-created_at')
    serializer_class = CourseListSerializer

    # Filtreleme ve Arama backend'lerini ekliyoruz
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]

    # Hangi alanlara göre filtreleme yapılabileceğini seçiyoruz
    filterset_fields = ['category__slug', 'level', 'is_free']

    # Arama yapılacak alanlar
    search_fields = ['title', 'description']

    # Sıralama yapılabilecek alanlar
    ordering_fields = ['price', 'rating', 'created_at']

class CourseDetailView(generics.RetrieveAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseDetailSerializer
    lookup_field = 'slug' # Kursa ID yerine slug (örn: /python-kursu/) ile erişmek daha şık

class AddReviewView(generics.CreateAPIView):
    """ Frontend'den Review (Yıldızlı) eklemek için """
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
    # Not: Gerçek senaryoda burada user'ı tokenden otomatik çekeriz
    # ama şimdilik formdan gelen user_id ile çalışabilir.

class AddCourseCommentView(generics.CreateAPIView):
    """ Frontend'den Comment (Yıldızsız Yorum) eklemek için """
    queryset = CourseComment.objects.all()
    serializer_class = CourseCommentSerializer


class ErrorPageSettingsView(APIView):
    # Loginsiz erişim için en kritik satır:
    permission_classes = [AllowAny]

    def get(self, request):
        # İçinde 'error' kelimesi geçen tüm ayarları veritabanından çek
        settings = SiteSetting.objects.filter(key_name__startswith='error_')

        # Frontend'in işini kolaylaştırmak için listeyi { "error_title": "...", "error_description": "..." } şekline çeviriyoruz
        data = {setting.key_name: setting.field_value for setting in settings}

        return Response(data)