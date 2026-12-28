# Edurock LMS

Django REST API ve Next.js arayüzünden oluşan bir online eğitim platformu. Docker ile paketlenir, Azure Pipelines ile sunucuya dağıtılır ve dağıtımdan sonra API entegrasyon testleri çalıştırılır. DevOps dersi kapsamında ekip projesi olarak geliştirildi.

## Özellikler

- Kurs listeleme, arama, filtreleme, değerlendirme ve yorumlar
- Öğrenci, eğitmen ve yönetici için ayrı paneller
- Token tabanlı giriş ve kayıt
- Blog, iletişim formu, bakım modu
- Swagger API dokümantasyonu (`/api/docs/`)

## Teknolojiler

| Katman | Araçlar |
|---|---|
| Backend | Python 3.12, Django 6, Django REST Framework, PostgreSQL |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS |
| DevOps | Docker Compose, Azure Pipelines, Azure Application Insights |
| Test | Django test, pytest, Selenium, Locust |

## Tema dosyaları

Arayüz, "Edurock - Education LMS" HTML temasından uyarlanmıştır. Temanın CSS, JavaScript, font ve görselleri lisans nedeniyle bu repoda yer almaz. Frontend'i derlemek için temanın `assets` klasörünü `frontend/public/assets` konumuna eklemeniz gerekir. Backend bu dosyalar olmadan da çalışır.

## Kurulum

### Docker ile

```bash
cp .env.example .env
docker compose up --build
```

Başlatmadan önce `.env` içindeki `DATABASE_URL` değerine SSL destekli bir PostgreSQL adresi (ör. Neon) yazın.

- Arayüz: http://localhost:3000
- API: http://localhost:8000/api/docs/

### Yerelde

Backend, `DATABASE_URL` tanımlı değilse `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST` ve `DB_PORT` ortam değişkenleriyle yerel PostgreSQL'e bağlanır.

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py tohumla            # örnek kurslar
python manage.py ogrenci_tohumla    # örnek öğrenciler
python manage.py runserver
```

```bash
cd frontend
npm install
npm run dev
```

Frontend, API'yi varsayılan olarak `http://localhost:8000` adresinde arar. Değiştirmek için `NEXT_PUBLIC_API_URL` tanımlayın.

## Testler

```bash
# Birim testleri
cd backend && python manage.py test

# API entegrasyon testleri (çalışan bir backend gerekir)
pip install pytest requests
pytest tests/integration_tests

# Arayüz testleri (Chrome ve çalışan bir frontend gerekir)
pip install selenium
pytest tests/selenium_tests

# Yük testi
pip install locust
locust -f tests/locustfile.py --host http://localhost:8000
```

Entegrasyon testlerinin hedefi `TEST_API_URL` ile değişir. Giriş yapan arayüz testleri `ogrenci`, `egitmen` ve `admin` hesaplarını kullanır; şifreleri `TEST_STUDENT_PASSWORD`, `TEST_INSTRUCTOR_PASSWORD` ve `TEST_ADMIN_PASSWORD` değişkenlerinden okur, tanımlı değilse atlanır.

## Dağıtım

`azure-pipelines.yml`, `main` dalına gelen her değişikliği SSH ile sunucuya kopyalar, konteynerleri yeniden oluşturur ve entegrasyon testlerini çalıştırır. Sunucudaki proje klasöründe `.env` dosyası, pipeline'da `TEST_API_URL` değişkeni bulunmalıdır.
