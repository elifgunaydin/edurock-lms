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

def test_event_details_page_load(driver):
    """Senaryo 17: Event detay sayfasının yüklenmesi ve Hero Banner kontrolü"""
    driver.get("http://localhost:3000/event-details")
    wait = WebDriverWait(driver, 10)
    
    # Sayfa ana başlığının "Event Details" olduğunu teyit et
    page_title = wait.until(EC.visibility_of_element_located((By.TAG_NAME, "h1")))
    assert "Event Details" in page_title.text, "Hero banner yüklenemedi!"

def test_event_info_boxes_render(driver):
    """Senaryo 18: EventInfoBox (Öğretmen, Lokasyon) bileşenlerinin görünürlüğü"""
    driver.get("http://localhost:3000/event-details")
    wait = WebDriverWait(driver, 10)
    
    driver.execute_script("window.scrollTo(0, 500);")
    time.sleep(2) # Animasyon bekleme payı
    
    # EventInfoBox bileşenlerini içeren kapsayıcıyı (Teacher, Location yazıları) kontrol et
    info_boxes = driver.find_elements(By.XPATH, "//*[contains(text(), 'Teacher:') or contains(text(), 'Location:')]")
    assert len(info_boxes) >= 2, "EventInfoBox bileşenleri ekrana basılmadı!"

def test_event_sidebar_features(driver):
    """Senaryo 19: Sidebar'daki EventFeatureItem listesinin doğruluğu"""
    driver.get("http://localhost:3000/event-details")
    wait = WebDriverWait(driver, 10)
    
    # Sidebar alanına doğru iniyoruz
    driver.execute_script("window.scrollTo(0, 800);")
    time.sleep(2)
    
    # EventFeatureItem bileşenlerinden birini bularak render edildiğini kanıtla
    feature_item = wait.until(EC.presence_of_element_located((By.XPATH, "//p[contains(text(), 'Total Duration:')]")))
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", feature_item)
    
    assert feature_item is not None, "Event özellikleri (Features) sidebar'a yüklenmedi!"

def test_event_action_buttons(driver):
    """Senaryo 20: Etkinlik bilgi alma (Telefon) ve Paylaşım butonlarının kontrolü"""
    driver.get("http://localhost:3000/event-details")
    wait = WebDriverWait(driver, 10)
    
    driver.execute_script("window.scrollTo(0, 600);")
    time.sleep(2)
    
    # 1. "More inquiry" altındaki telefon butonunu bul
    # İçinde '+47 333' geçen butonu arıyoruz
    phone_btn = wait.until(EC.presence_of_element_located((By.XPATH, "//button[contains(., '+47 333')]")))
    
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", phone_btn)
    time.sleep(1)
    
    assert phone_btn.is_enabled(), "Telefon/Bilgi Alma butonu aktif değil!"
    
    # 2. Sayfanın en altındaki "Sponsored" ve "Share" (Paylaşım) bölümünü kontrol et
    facebook_share = driver.find_elements(By.CSS_SELECTOR, ".icofont-facebook")
    assert len(facebook_share) > 0, "Paylaşım (Share) ikonları ekrana yüklenmedi!"