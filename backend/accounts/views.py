from rest_framework import generics, status
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from django.contrib.auth import get_user_model
from .serializers import RegisterSerializer, InstructorListSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Count
from courses.models import CourseEnrollment, Course
from drf_spectacular.utils import extend_schema
from drf_spectacular.types import OpenApiTypes
from typing import Any, Dict

User = get_user_model()

@extend_schema(tags=['Instructors'])
class InstructorListView(generics.ListAPIView):
    """
    Sistemdeki tüm aktif eğitmenleri ve onların kurs sayılarını listeler.
    Frontend'deki 'Instructors' sayfasında kullanılır.
    """
    serializer_class = InstructorListSerializer
    permission_classes = [] # Herkes bu listeyi görebilir (Giriş yapmaya gerek yok)

    def get_queryset(self):
        # 1. Sadece aktif ve eğitmen olan kullanıcıları filtrele
        # 2. annotate ile 'courses' (Course modelindeki related_name) tablosuna bakıp sayısını al
        return User.objects.filter(
            is_instructor=True,
            is_active=True
        ).annotate(
            course_count=Count('courses')
        ).order_by('-course_count') # En çok kursu olan eğitmen en üstte çıksın

class RegisterView(generics.CreateAPIView):
    """
    Sign Up formu için endpoint.
    """
    queryset = User.objects.all()
    serializer_class = RegisterSerializer


class LoginView(APIView):
    """
    Login formu için endpoint. Başarılı girişte Token ve kullanıcı rollerini döner.
    """

    def post(self, request):
        username_or_email = request.data.get('username')
        password = request.data.get('password')

        if not username_or_email or not password:
            return Response({"error": "Kullanıcı adı/e-posta ve şifre zorunludur."}, status=status.HTTP_400_BAD_REQUEST)

        # Email ile giriş desteği için küçük kontrol
        user_obj = User.objects.filter(email=username_or_email).first()
        if user_obj:
            username = user_obj.username
        else:
            username = username_or_email

        # Kimlik doğrulama
        user = authenticate(username=username, password=password)

        if user:
            # Token üretimi veya mevcut olanı getirme
            token, created = Token.objects.get_or_create(user=user)

            # Frontend'in kullanacağı kritik verileri içeren yanıt paketi
            return Response({
                "token": token.key,
                "username": user.username,
                "email": user.email,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "is_instructor": user.is_instructor,
                "is_student": user.is_student,
                "account_tier": user.account_tier,
                "profile_image": user.profile_image.url if user.profile_image else None
            }, status=status.HTTP_200_OK)
        else:
            return Response({"error": "Hatalı kullanıcı adı, e-posta veya şifre!"}, status=status.HTTP_401_UNAUTHORIZED)


class UserDashboardView(APIView):
    """
    Giriş yapan kullanıcının rolüne göre tüm istatistikleri ve
    kurs listesini Frontend'in beklediği JSON formatında döner.
    """
    permission_classes = [IsAuthenticated]

    @extend_schema(responses=OpenApiTypes.OBJECT, tags=['Dashboard'])
    def get(self, request):
        user = request.user

        unread_messages = user.received_messages.filter(is_read=False).count()

        response_data: Dict[str, Any] = {
            'user_info': {
                'id': user.id,
                'username': user.username,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'email': user.email,
                'profile_image': request.build_absolute_uri(user.profile_image.url) if user.profile_image else None,
                'is_student': not user.is_instructor and not user.is_staff,
                'is_instructor': user.is_instructor,
                'is_admin': user.is_staff or user.is_superuser
            },
            'unread_messages': unread_messages,
        }

        # SENARYO A: Kullanıcı ADMIN (Sistem Yöneticisi) ise
        if user.is_staff or user.is_superuser:
            all_courses = Course.objects.annotate(student_count=Count('enrolled_students')).order_by('-created_at')[:5]

            response_data['dashboard_type'] = 'admin'
            response_data['stats'] = {
                'enrolled_courses': Course.objects.count(),  # Sistemdeki toplam kurs sayısı
                'active_courses': User.objects.filter(is_instructor=True).count(),  # Eğitmen sayısı
                'completed_courses': User.objects.filter(is_staff=False, is_instructor=False).count(),  # Öğrenci sayısı
                'total_certificates': 0
            }

            response_data['recent_courses'] = [
                {
                    'id': c.id,
                    'title': c.title,
                    'thumbnail': request.build_absolute_uri(c.thumbnail.url) if c.thumbnail else None,
                    'category': c.category.name if c.category else "Genel",
                    'lesson_count': c.sections.aggregate(items_count=Count('items'))['items_count'] or 0,
                    'duration': c.duration,
                    'instructor_name': f"{c.instructor.first_name} {c.instructor.last_name}".strip() or c.instructor.username,
                    'instructor_image': request.build_absolute_uri(
                        c.instructor.profile_image.url) if c.instructor.profile_image else None,
                    'enrolled_students': c.student_count,
                    'rating': str(c.rating),
                    'progress': 100
                } for c in all_courses
            ]

        # SENARYO B: Kullanıcı EĞİTMEN ise
        elif user.is_instructor:
            created_courses = Course.objects.filter(instructor=user).annotate(
                student_count=Count('enrolled_students')
            )
            response_data['dashboard_type'] = 'instructor'
            response_data['stats'] = {
                'enrolled_courses': created_courses.count(),
                'active_courses': created_courses.count(),
                'completed_courses': 0,
                'total_certificates': 0
            }

            response_data['recent_courses'] = [
                {
                    'id': c.id,
                    'title': c.title,
                    'thumbnail': request.build_absolute_uri(c.thumbnail.url) if c.thumbnail else None,
                    'category': c.category.name if c.category else "Genel",
                    'lesson_count': c.sections.aggregate(items_count=Count('items'))['items_count'] or 0,
                    'duration': c.duration,
                    'instructor_name': f"{c.instructor.first_name} {c.instructor.last_name}".strip() or c.instructor.username,
                    'instructor_image': request.build_absolute_uri(
                        c.instructor.profile_image.url) if c.instructor.profile_image else None,
                    'enrolled_students': c.student_count,
                    'rating': str(c.rating),
                    'progress': 0
                } for c in created_courses
            ]

        # SENARYO C: Kullanıcı ÖĞRENCİ ise
        else:
            enrollments = CourseEnrollment.objects.filter(user=user, is_active=True)

            enrolled_courses_count = enrollments.count()
            completed_courses_count = 0
            recent_courses_data = []

            for enrollment in enrollments:
                course = enrollment.course
                instructor = course.instructor

                total_items = course.sections.aggregate(items_count=Count('items'))['items_count'] or 0

                completed_items = user.lesson_progresses.filter(
                    lesson_item__section__course=course,
                    is_completed=True
                ).count()

                if total_items > 0 and completed_items == total_items:
                    completed_courses_count += 1

                progress_percent = int((completed_items / total_items) * 100) if total_items > 0 else 0

                recent_courses_data.append({
                    'id': course.id,
                    'title': course.title,
                    'thumbnail': request.build_absolute_uri(course.thumbnail.url) if course.thumbnail else None,
                    'category': course.category.name if course.category else "Genel",
                    'lesson_count': total_items,
                    'duration': course.duration,
                    'instructor_name': f"{instructor.first_name} {instructor.last_name}".strip() or instructor.username,
                    'instructor_image': request.build_absolute_uri(
                        instructor.profile_image.url) if instructor.profile_image else None,
                    'enrolled_students': course.enrolled_students.count(),
                    'rating': str(course.rating),
                    'progress': progress_percent
                })

            active_courses_count = enrolled_courses_count - completed_courses_count

            response_data['dashboard_type'] = 'student'
            response_data['stats'] = {
                'enrolled_courses': enrolled_courses_count,
                'active_courses': active_courses_count,
                'completed_courses': completed_courses_count,
                'total_certificates': user.certificates.count()
            }
            response_data['recent_courses'] = recent_courses_data

        return Response(response_data)