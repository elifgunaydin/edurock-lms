import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

BASE_URL = "http://localhost:3000"

@pytest.fixture(scope="module")
def driver():
    """Tüm testler boyunca aynı tarayıcı oturumunu açık tutar."""
    options = webdriver.ChromeOptions()
    options.add_argument('--window-size=1920,1080')
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(10)
    yield driver
    driver.quit()

def wait_for_page_ready(driver):
    """React'in ve Preloader'ın tam yüklenmesi için statik ve dinamik bekleme."""
    time.sleep(1)
    try:
        WebDriverWait(driver, 5).until(EC.invisibility_of_element_located((By.CSS_SELECTOR, "div.preloader")))
    except:
        pass

class TestHomePage:
    """Ana Sayfa (Vİtrin) Fonksiyonellik ve Render Testleri"""

    def test_1_homepage_loads_successfully(self, driver):
        """Ana sayfanın başarılı bir şekilde HTTP 200/React Render durumunda açıldığını test eder."""
        driver.get(BASE_URL)
        wait_for_page_ready(driver)
        
        # Sayfanın başlığının veya ana yapısının yüklendiğini kontrol edelim
        # (Next.js genellikle body veya main etiketiyle başlar)
        main_content = driver.find_element(By.TAG_NAME, "main")
        assert main_content.is_displayed(), "Ana sayfa (main etiketi) render edilemedi!"

    def test_2_navbar_and_menu_items_visible(self, driver):
        """Üst menünün (Navbar) ve içindeki linklerin (Courses, Dashboard vb.) görünürlüğünü test eder."""
        wait = WebDriverWait(driver, 10)
        
        # Navbar'daki "Courses" veya "Dashboard" linklerinden birini bulalım
        courses_link = wait.until(EC.visibility_of_element_located((By.XPATH, "//a[contains(text(), 'Courses')]")))
        assert courses_link.is_displayed(), "Navbar'daki Courses linki görünmüyor!"
        
        # Logo görünürlüğünü kontrol et
        logo = driver.find_element(By.XPATH, "//img[contains(@src, 'logo')]")
        assert logo.is_displayed(), "Site logosu yüklenemedi!"

    def test_3_hero_section_renders(self, driver):
        """Ana sayfadaki büyük karşılama (Hero/Banner) alanının yüklendiğini doğrular."""
        # Ana sayfanda muhtemelen "Get Started" veya benzeri bir büyük buton vardır
        wait = WebDriverWait(driver, 10)
        try:
            get_started_btn = wait.until(EC.presence_of_element_located((By.XPATH, "//a[contains(text(), 'Get Started')]")))
            assert get_started_btn.is_displayed(), "Hero bölümündeki Get Started butonu bulunamadı!"
        except:
            # Eğer Get Started yoksa, herhangi bir büyük başlığı (h1 veya h2) arayalım
            hero_title = driver.find_elements(By.TAG_NAME, "h1")
            assert len(hero_title) > 0, "Ana sayfada karşılama başlığı (H1) bulunamadı!"

    def test_4_course_cards_loaded_from_backend(self, driver):
        """Ana sayfadaki kurs kartlarının (CourseCard bileşeni) ekranda listelendiğini test eder."""
        # Senin yazdığın CourseCard'ların içinde genelde icofont-book-alt (Lesson) veya icofont-clock-time (Duration) oluyor.
        wait = WebDriverWait(driver, 10)
        
        # Sayfayı biraz aşağı kaydıralım ki kurslar (Lazy load varsa) yüklensin
        driver.execute_script("window.scrollBy(0, 800);")
        time.sleep(1)

        # Kurs kartlarındaki "Lesson" veya "Duration" ikonlarını arıyoruz
        course_cards = wait.until(EC.presence_of_all_elements_located((By.CSS_SELECTOR, "i.icofont-book-alt, i.icofont-star")))
        
        assert len(course_cards) > 0, "Ana sayfada hiçbir kurs kartı yüklenmedi! API bağlantısını veya render'ı kontrol et."

    def test_5_footer_presence(self, driver):
        """Sayfanın en altına (Footer) inerek alt bilgi kısmının varlığını doğrular."""
        # Sayfanın en altına kaydır
        driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
        time.sleep(1)
        
        # Footer etiketini bul
        footer = driver.find_element(By.TAG_NAME, "footer")
        assert footer.is_displayed(), "Footer bölümü ekranda görünmüyor!"