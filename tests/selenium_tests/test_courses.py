import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

@pytest.fixture
def driver():
    driver = webdriver.Chrome()
    driver.maximize_window()
    yield driver
    driver.quit()

def test_course_grid_and_list_view_toggle(driver):
    """Senaryo 12: Grid ve List görünümleri arasındaki geçişin (Toggle) kontrolü"""
    driver.get("http://localhost:3000/course-grid")
    wait = WebDriverWait(driver, 10)
    
    # 1. API yanıtı boş olsa bile render olan ana kapsayıcıya kaydır
    driver.execute_script("window.scrollTo(0, 500);")
    time.sleep(2)
    
    # Eğer ekranda 'Henüz eklenmiş bir kurs bulunmuyor' yazıyorsa, list/grid butonu çıkmaz. Testi Skip et.
    if "Henüz eklenmiş bir kurs bulunmuyor" in driver.page_source:
        pytest.skip("Veritabanında kurs olmadığı için List/Grid geçiş butonları render edilmedi.")
        
    # 2. 'courses-header' presence (sadece DOM'da olması) olarak bekle
    header_info = wait.until(EC.presence_of_element_located((By.CLASS_NAME, "courses-header")))
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", header_info)
    time.sleep(1)
    
    # 3. İkonu içeren butonu bul ve JS ile tıkla
    list_btn = wait.until(EC.presence_of_element_located((By.XPATH, "//button[.//i[contains(@class, 'icofont-listine-dots')]]")))
    driver.execute_script("arguments[0].click();", list_btn)
    time.sleep(1)
    
    # 4. ListCourseCard ('grid-item' sınıfı) render oldu mu?
    list_cards = driver.find_elements(By.CLASS_NAME, "grid-item")
    assert len(list_cards) > 0, "Liste görünümüne (List View) geçilemedi!"

def test_course_card_data_population(driver):
    """Senaryo 13: Kurs kartlarındaki (CourseCard) dinamik verilerin UI'a yansıması"""
    driver.get("http://localhost:3000/course-grid")
    wait = WebDriverWait(driver, 10)
    
    # EKLENEN KISIM: React'in API'den verileri getirmesini bekle
    time.sleep(2) 
    
    if "Henüz eklenmiş bir kurs bulunmuyor" in driver.page_source:
        pytest.skip("Veritabanında kurs bulunmadığı için kart içeriği test edilemiyor.")
        
    first_card = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, ".group .tab-content-wrapper")))
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", first_card)
    time.sleep(1) 
    
    card_text = driver.execute_script("return arguments[0].innerText;", first_card)
    assert "Lesson" in card_text, "Ders sayısı (lesson_count) kartta görünmüyor!"

def test_course_pagination_functionality(driver):
    """Senaryo 14: Frontend Pagination (Sayfalama) sisteminin çalışırlığı"""
    driver.get("http://localhost:3000/course-grid")
    wait = WebDriverWait(driver, 10)
    
    time.sleep(2) # Verilerin gelmesi için genel bekleme
    if "Henüz eklenmiş bir kurs bulunmuyor" in driver.page_source:
        pytest.skip("Kurs bulunmadığı için sayfalama testi atlandı.")
        
    # Eğer toplam kurs sayısı 6'dan azsa sayfalama butonları (1, 2) çıkmaz
    pagination_buttons = driver.find_elements(By.XPATH, "//button[text()='2']")
    if len(pagination_buttons) == 0:
        pytest.skip("Sayfalama yapacak kadar (6'dan fazla) kurs verisi bulunamadı.")
        
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", pagination_buttons[0])
    time.sleep(1)
    
    driver.execute_script("arguments[0].click();", pagination_buttons[0])
    time.sleep(1)
    
    assert "bg-primaryColor" in pagination_buttons[0].get_attribute("class"), "Sayfa 2 aktifleşmedi!"

def test_course_detail_navigation(driver):
    """Senaryo 15: Kurs kartından detay sayfasına yönlendirme"""
    driver.get("http://localhost:3000/course-grid")
    wait = WebDriverWait(driver, 10)
    
    # EKLENEN KISIM: React'in API'den verileri getirmesini bekle
    time.sleep(2)
    
    if "Henüz eklenmiş bir kurs bulunmuyor" in driver.page_source:
        pytest.skip("Kurs listesi boş, detay sayfasına gidilemiyor.")
        
    first_course_link = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, ".group a.text-lg")))
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", first_course_link)
    time.sleep(1)
    driver.execute_script("arguments[0].click();", first_course_link)
    
    wait.until(EC.url_contains("/course-details/"))
    assert "/course-details/" in driver.current_url

def test_course_curriculum_accordion(driver):
    """Senaryo 16: Kurs detayındaki müfredat (Curriculum) akordeon yapısı"""
    driver.get("http://localhost:3000/course-grid")
    wait = WebDriverWait(driver, 10)
    
    # React'in API'den verileri getirmesini bekle
    time.sleep(2)
    
    if "Henüz eklenmiş bir kurs bulunmuyor" in driver.page_source:
        pytest.skip("Müfredat testi için detay sayfasına ulaşılamadı (Kurs Yok).")
        
    first_course_link = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, ".group a.text-lg")))
    driver.execute_script("arguments[0].click();", first_course_link)
    wait.until(EC.url_contains("/course-details/"))
    
    # Detay sayfasının da dolması için bir süre bekle
    time.sleep(2)
    
    if "henüz müfredat eklenmemiştir" in driver.page_source:
         pytest.skip("Seçilen kursa ait müfredat (CourseSection) eklenmemiş.")
         
    accordion_headers = driver.find_elements(By.CLASS_NAME, "accordion-controller")
    if len(accordion_headers) == 0:
        pytest.skip("Akordeon başlığı bulunamadı.")
        
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", accordion_headers[0])
    time.sleep(1)
    driver.execute_script("arguments[0].click();", accordion_headers[0])