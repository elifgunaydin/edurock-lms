import random
from django.core.management.base import BaseCommand
from faker import Faker
from django.contrib.auth import get_user_model
# Kendi model isimlerine göre burayı güncelle:
from courses.models import Course, Review

User = get_user_model()


class Command(BaseCommand):
    help = 'Faker kullanarak kurslar için rastgele değerlendirmeler (review) oluşturur.'

    def handle(self, *args, **kwargs):
        # Türkçe içerik üretmesi için 'tr_TR' parametresini veriyoruz
        fake = Faker(['tr_TR'])

        courses = Course.objects.all()
        users = User.objects.all()

        if not courses.exists() or not users.exists():
            self.stdout.write(
                self.style.ERROR('Hata: Veritabanında kurs veya kullanıcı bulunamadı! Önce onları oluşturun.'))
            return

        self.stdout.write(self.style.WARNING('Kurs incelemeleri oluşturuluyor... Lütfen bekleyin.'))

        reviews_to_create = []

        for course in courses:
            # Her kursa rastgele 3 ile 8 arası yorum gelsin
            num_reviews = random.randint(3, 8)

            # Aynı kişinin aynı kursa iki kez yorum yapmasını önlemek için kullanıcıları rastgele seçiyoruz
            sample_size = min(num_reviews, users.count())
            selected_users = random.sample(list(users), sample_size)

            for user in selected_users:
                # Gerçekçi olsun diye puanlamayı 3 ile 5 arası tutuyoruz :)
                rating = random.randint(3, 5)
                # Ortalama 2-3 cümlelik mantıklı görünen rastgele bir paragraf
                comment = fake.paragraph(nb_sentences=random.randint(2, 4))

                review = Review(
                    course=course,
                    user=user,
                    rating=rating,
                    comment=comment,
                    # Eğer modelinde tarih (created_at) alanı varsa şu satırı da açabilirsin:
                    # created_at=fake.date_time_between(start_date='-6m', end_date='now')
                )
                reviews_to_create.append(review)

        # For döngüsünün içinde tek tek save() yapmak veritabanını felç eder.
        # bulk_create ile binlerce veriyi tek seferde fişek gibi veritabanına yazıyoruz.
        Review.objects.bulk_create(reviews_to_create)

        self.stdout.write(self.style.SUCCESS(f'Başarılı! Toplam {len(reviews_to_create)} adet inceleme/yorum eklendi.'))