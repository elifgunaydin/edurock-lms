import random
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from faker import Faker

# MODEL İSİMLERİNİ KONTROL ET:
# Kurs yorum modelinin adı 'CourseComment' değilse kendi modeline göre değiştir.
from courses.models import Course, Review, CourseComment
from blog.models import BlogPost, Comment

User = get_user_model()


class Command(BaseCommand):
    help = 'Sistemdeki tüm kurslara review ve yorum, bloglara ise yorum ekler.'

    def handle(self, *args, **kwargs):
        fake = Faker('tr_TR')

        users = list(User.objects.filter(is_active=True))
        courses = list(Course.objects.all())
        blogs = list(BlogPost.objects.all())

        if not users or not courses:
            self.stdout.write(self.style.ERROR("Sistemde yeterli Kullanıcı veya Kurs yok! Önce onları tohumlayın."))
            return

        self.stdout.write(self.style.WARNING("Tüm yorumlar ve değerlendirmeler üretiliyor..."))

        # 1. BÖLÜM: KURSLARA REVIEW (Yıldızlı Puanlama) EKLEME
        for course in courses:
            num_reviews = random.randint(3, 6)
            reviewers = random.sample(users, min(num_reviews, len(users)))

            for user in reviewers:
                rating = random.choice([4, 4, 5, 5, 5, 3])
                Review.objects.create(
                    course=course,
                    user=user,
                    rating=rating,
                    comment=fake.paragraph(nb_sentences=2)
                )
            self.stdout.write(f"-> {course.title} için {num_reviews} adet Yıldızlı Review eklendi.")

        self.stdout.write(self.style.SUCCESS("Kurs review işlemleri tamamlandı.\n"))

        # 2. BÖLÜM: KURSLARA GENEL YORUM
        for course in courses:
            # Her kursun soru-cevap/tartışma kısmına rastgele 2 ila 5 yorum ekle
            num_course_comments = random.randint(2, 5)
            course_commenters = random.sample(users, min(num_course_comments, len(users)))

            for user in course_commenters:
                CourseComment.objects.create(
                    course=course,
                    name=fake.name(),  # Faker'dan rastgele isim üret
                    email=fake.email(),  # Faker'dan rastgele email üret
                    message=fake.sentence(nb_words=10)  # Yorum metnini buraya ver
                    # "Şu dersteki kodlama kısmını anlayamadım, yardımcı olur musunuz?" gibi sahte metinler
                )
            self.stdout.write(f"-> {course.title} için {num_course_comments} adet Kurs İçi Yorum/Soru eklendi.")

        self.stdout.write(self.style.SUCCESS("Kurs içi yorum işlemleri tamamlandı.\n"))

        # 3. BÖLÜM: BLOG YAZISINA YORUM EKLEME
        if blogs:
            for blog in blogs:
                num_comments = random.randint(2, 4)
                commenters = random.sample(users, min(num_comments, len(users)))

                for user in commenters:
                    Comment.objects.create(
                        post=blog,
                        user=user,
                        content=fake.paragraph(nb_sentences=2)
                    )
            self.stdout.write(self.style.SUCCESS("Blog yorumları başarıyla eklendi"))
        else:
            self.stdout.write(self.style.WARNING("Sistemde hiç Blog bulunamadı, blog yorumları atlandı."))

        self.stdout.write(
            self.style.SUCCESS("\n [Başarılı] Kurs reviewları, kurs yorumları ve blog yorumları başarıyla yüklendi"))