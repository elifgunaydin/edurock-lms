
from django.contrib import admin
from .models import (
    Category, Course, CourseSection, LessonItem,
    QuizQuestion, QuizOption, Review, CourseComment, AssignmentSubmission
)

admin.site.register(Category)
admin.site.register(Review)
admin.site.register(CourseComment)
admin.site.register(AssignmentSubmission)
admin.site.register(QuizOption)


# ==========================================
# 1. QUIZ SORULARI VE ŞIKLARI
# ==========================================
class QuizOptionInline(admin.TabularInline):
    model = QuizOption
    extra = 4  # Yeni soru eklerken varsayılan olarak 4 boş şık satırı getirir
    fields = ['text', 'is_correct']

@admin.register(QuizQuestion)
class QuizQuestionAdmin(admin.ModelAdmin):
    inlines = [QuizOptionInline]
    list_display = ['text', 'lesson_item', 'order']
    list_filter = ['lesson_item__section__course']
    search_fields = ['text']


# ==========================================
# 2. BÖLÜMLER VE DERS İÇERİKLERİ
# ==========================================
class LessonItemInline(admin.TabularInline):
    model = LessonItem
    extra = 1
    # Formun admin panelinde çok yana doğru uzayıp taşmaması için kritik alanları listeliyoruz
    fields = ['title', 'item_type', 'duration', 'is_preview', 'order']


@admin.register(CourseSection)
class CourseSectionAdmin(admin.ModelAdmin):
    inlines = [LessonItemInline]
    list_display = ['title', 'course', 'order']
    list_filter = ['course']
    search_fields = ['title']


# ==========================================
# 3. KURS VE BÖLÜMLER
# ==========================================
class CourseSectionInline(admin.StackedInline):
    # StackedInline kullanıyoruz çünkü bölümler alt alta daha geniş ve rahat görünür
    model = CourseSection
    extra = 1
    fields = ['title', 'order']


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    inlines = [CourseSectionInline]
    list_display = ['title', 'category', 'instructor', 'price', 'is_free', 'rating']
    list_filter = ['category', 'is_free', 'level', 'language']
    search_fields = ['title', 'description']
    prepopulated_fields = {'slug': ('title',)}


# ==========================================
# DİĞER DESTEK MODELLERİNİN KAYDI
# ==========================================
@admin.register(LessonItem)
class LessonItemAdmin(admin.ModelAdmin):
    """
    Ders içeriklerinin detaylı alanlarını (video_url, content, ödev dosyası vb.)
    rahatça düzenlemek için tekil yönetim paneli.
    """
    list_display = ['title', 'section', 'item_type', 'order']
    list_filter = ['item_type', 'section__course']
    search_fields = ['title', 'content']