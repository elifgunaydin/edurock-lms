from rest_framework import serializers
from .models import Course, Category, Review, CourseComment, CourseSection, LessonItem, QuizQuestion, QuizOption
from accounts.serializers import UserSerializer
from drf_spectacular.utils import extend_schema_field

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug']

class CourseListSerializer(serializers.ModelSerializer):

    category = CategorySerializer(read_only=True)
    instructor = UserSerializer(read_only=True)

    # Duration alanına özel bir dönüştürücü (Method Field) ekliyoruz
    # Eskiden direkt metindi şimdi 90 dakikayı 1 hr 30 min yapacak
    duration = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'category', 'instructor','thumbnail',
            'lesson_count', 'duration', 'price', 'old_price', 'is_free', 'rating'
        ]

    # DRF, "duration" alanını doldurmak için otomatik olarak "get_duration" fonksiyonunu arar
    def get_duration(self, obj)->str:
        if not obj.duration:
            return "0 min"

        try:
            # Gelen veriyi (eğer eski bir metinse diye) önce zorla tam sayıya çevirmeye çalışıyoruz
            duration_int = int(obj.duration)
        except ValueError:
            # Eğer çevrilemiyorsa (örneğin veritabanında hala "1 hr 30 min" yazıyorsa)
            # kodu çökertmek yerine, geçici olarak o eski yazıyı direkt geri döndür.
            return str(obj.duration)

        hours = duration_int // 60
        minutes = duration_int % 60

        if hours > 0 and minutes > 0:
            return f"{hours} hr {minutes} min"
        elif hours > 0:
            return f"{hours} hr"
        else:
            return f"{minutes} min"


class ReviewSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user', 'rating', 'comment', 'created_at']


class CourseCommentSerializer(serializers.ModelSerializer):
    # Misafir kullanıcıların e-postalarından dinamik avatar üreten mantığı tekrar buraya koyuyoruz
    # (Çünkü bu yorumlar sisteme kayıtlı olmayan biri tarafından da atılabilir)
    user_profile_image = serializers.SerializerMethodField()
    # Bu yoruma yazılan alt cevapları getiren recursive alan
    replies = serializers.SerializerMethodField()

    class Meta:
        model = CourseComment
        fields = ['id', 'course', 'name', 'email', 'website', 'message', 'created_at', 'user_profile_image', 'replies']

    
    def get_user_profile_image(self, obj)->str:
        from django.contrib.auth import get_user_model
        User = get_user_model()

        user = User.objects.filter(email=obj.email).first()
        if user and user.profile_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(user.profile_image.url)
            return user.profile_image.url

        clean_name = obj.name.replace(" ", "+")
        return f"https://ui-avatars.com/api/?name={clean_name}&background=6342E6&color=fff"

    @extend_schema_field(serializers.ListField(child=serializers.DictField()))
    def get_replies(self, obj):
        if obj.replies.exists():
            return CourseCommentSerializer(obj.replies.all(), many=True, context=self.context).data
        return []


class QuizOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizOption
        fields = ['id', 'text', 'is_correct']


class QuizQuestionSerializer(serializers.ModelSerializer):
    options = QuizOptionSerializer(many=True, read_only=True)

    class Meta:
        model = QuizQuestion
        fields = ['id', 'text', 'options']



class LessonItemSerializer(serializers.ModelSerializer):
    questions = serializers.SerializerMethodField()

    class Meta:
        model = LessonItem
        fields = [
            'id', 'title', 'item_type', 'duration', 'is_preview',
            'video_url', 'content', 'total_marks', 'assignment_file',
            'quiz_time_limit', 'quiz_attempts', 'questions'
        ]

    @extend_schema_field(QuizQuestionSerializer(many=True))
    def get_questions(self, obj):
        # Sadece öğe tipi quiz ise soruları getir, yoksa boş liste dön
        if obj.item_type == 'quiz':
            return QuizQuestionSerializer(obj.questions.all(), many=True).data
        return []


# 3. Akordeon Başlıkları İçin Serializer
class CourseSectionSerializer(serializers.ModelSerializer):
    items = LessonItemSerializer(many=True, read_only=True)

    class Meta:
        model = CourseSection
        fields = ['id', 'title', 'order', 'items']


class CourseDetailSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    instructor_name = serializers.CharField(source='instructor.username', read_only=True)
    sections = CourseSectionSerializer(many=True, read_only=True) #Kurs içerikleri
    formatted_duration = serializers.SerializerMethodField()

    reviews = ReviewSerializer(many=True, read_only=True)  # İncelemeler, yıldızlı

    course_comments = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = '__all__'

    def get_formatted_duration(self, obj)->str:
        # zaman formatlama
        return f"{obj.duration // 60}h {obj.duration % 60}m"

    def get_course_comments(self, obj)->list:
        top_level_comments = obj.course_comments.filter(parent__isnull=True)
        return CourseCommentSerializer(top_level_comments, many=True, context=self.context).data




