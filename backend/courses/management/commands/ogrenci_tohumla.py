import random
import uuid
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from courses.models import Course, CourseEnrollment, UserLessonProgress, Certificate, Wishlist
from faker import Faker

User = get_user_model()


class Command(BaseCommand):
    help = 'Sisteme test öğrencileri ekler, onları kurslara kaydeder, dersleri tamamlatır ve sertifika verir.'

    def handle(self, *args, **kwargs):
        fake = Faker('tr_TR')

        # Sistemdeki mevcut kursları çekiyoruz
        courses = list(Course.objects.all())

        if len(courses) < 2:
            self.stdout.write(
                self.style.ERROR("Yeterli kurs yok! Önce 'python manage.py tohumla' komutunu çalıştırın."))
            return

        self.stdout.write(self.style.WARNING("Öğrenci ve ilerleme verileri üretiliyor, lütfen bekleyin..."))

        # 5 Adet Test Öğrencisi Oluştur
        for i in range(5):
            student = User.objects.create_user(
                username=fake.unique.user_name(),
                email=fake.unique.email(),
                password="testpassword123",
                first_name=fake.first_name(),
                last_name=fake.last_name(),
                is_instructor=False  # Kesinlikle öğrenci
            )

            # Öğrenciyi rastgele 2 kursa kaydet
            enrolled_courses = random.sample(courses, 2)

            for idx, course in enumerate(enrolled_courses):
                # 1. Kursa Kayıt İşlemi (Enrollment)
                CourseEnrollment.objects.create(user=student, course=course)

                # Kursun altındaki tüm ders içeriklerini düz bir liste haline getir
                all_lessons = []
                for section in course.sections.all():
                    all_lessons.extend(list(section.items.all()))

                if not all_lessons:
                    continue

                # SENARYO 1: İlk kursu %100 bitirsin ve Sertifika alsın
                if idx == 0:
                    for lesson in all_lessons:
                        UserLessonProgress.objects.create(
                            user=student,
                            lesson_item=lesson,
                            is_completed=True
                        )

                    # Tüm dersler bittiği için Sertifika veriyoruz
                    # UUID ile rastgele gerçekçi bir sertifika kodu üretiyoruz (Örn: 9F8A-CERT)
                    cert_id = str(uuid.uuid4()).upper().split('-')[0] + "-CERT"
                    Certificate.objects.create(
                        user=student,
                        course=course,
                        certificate_id=cert_id
                    )

                # SENARYO 2: İkinci kursun sadece YARISINI bitirsin (İlerleme çubuğu %50 dolsun diye)
                elif idx == 1:
                    half_lessons = all_lessons[:len(all_lessons) // 2]
                    for lesson in half_lessons:
                        UserLessonProgress.objects.create(
                            user=student,
                            lesson_item=lesson,
                            is_completed=True
                        )

            # 3. Öğrencinin kayıtlı OLMADIĞI rastgele 1 kursu Favorilere (Wishlist) ekle
            unregistered_courses = [c for c in courses if c not in enrolled_courses]
            if unregistered_courses:
                Wishlist.objects.create(
                    user=student,
                    course=random.choice(unregistered_courses)
                )

            self.stdout.write(f"Öğrenci oluşturuldu ve işlendi: {student.username}")

        self.stdout.write(self.style.SUCCESS(
            "\n[BAŞARILI] Öğrenciler, kurs kayıtları, ders ilerlemeleri ve sertifikalar sisteme eklendi"))