import random
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from courses.models import Category, Course, CourseSection, LessonItem, QuizQuestion, QuizOption
from faker import Faker

User = get_user_model()


class Command(BaseCommand):
    help = 'Veritabanını test verileriyle doldurur (Seeding).'

    def handle(self, *args, **kwargs):
        # Türkçe veri üretmesi için Faker'ı tr_TR ile başlatıyoruz
        fake = Faker('tr_TR')

        self.stdout.write(self.style.WARNING("Veri üretimi başlıyor, lütfen bekleyin..."))

        # 1. Kategori Oluştur
        category, created = Category.objects.get_or_create(
            name="Yazılım Geliştirme",
            slug="yazilim-gelistirme"
        )

        # 2. Eğitmen Oluştur (is_instructor=True olmak zorunda)
        instructor_email = fake.unique.email()
        instructor = User.objects.create_user(
            username=fake.user_name(),
            email=instructor_email,
            password="testpassword123",
            is_instructor=True
        )
        self.stdout.write(f"Eğitmen oluşturuldu: {instructor.username}")

        # 3. Kurslar Oluştur (Örneğin 3 adet)
        for i in range(3):
            course = Course.objects.create(
                title=fake.catch_phrase(),
                slug=fake.unique.slug(),
                category=category,
                instructor=instructor,
                duration=random.randint(60, 300),
                price=random.randint(50, 500),
                description=fake.text(max_nb_chars=500),
            )

            # 4. Her Kursa 2'şer Bölüm (Section) Ekle
            for section_idx in range(2):
                section = CourseSection.objects.create(
                    course=course,
                    title=f"Bölüm {section_idx + 1}: {fake.word().capitalize()}",
                    order=section_idx
                )

                # 5. Her Bölüme Ders İçerikleri Ekle (1 Video, 1 Doküman, 1 Quiz)

                # Video Dersi
                LessonItem.objects.create(
                    section=section,
                    title="Giriş ve Kurulum Videoları",
                    item_type='video',
                    duration=15,
                    video_url="https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                    order=1
                )

                # Materyal
                LessonItem.objects.create(
                    section=section,
                    title="Ders Kaynak Kodları",
                    item_type='material',
                    content=fake.paragraph(nb_sentences=5),
                    order=2
                )

                # Quiz ve Soruları
                quiz_item = LessonItem.objects.create(
                    section=section,
                    title="Bölüm Sonu Sınavı",
                    item_type='quiz',
                    quiz_time_limit=10,
                    order=3
                )

                # Quize 2 Soru Ekle
                for q_idx in range(2):
                    question = QuizQuestion.objects.create(
                        lesson_item=quiz_item,
                        text=f"{fake.sentence()} sorusunun cevabı nedir?",
                        order=q_idx
                    )
                    # Her soruya 3 şık ekle (Sadece 1'i doğru)
                    QuizOption.objects.create(question=question, text=fake.word(), is_correct=True)
                    QuizOption.objects.create(question=question, text=fake.word(), is_correct=False)
                    QuizOption.objects.create(question=question, text=fake.word(), is_correct=False)

        self.stdout.write(
            self.style.SUCCESS("\n[BAŞARILI] Veritabanı dummy (sahte) verilerle mükemmel bir şekilde tohumlandı!"))