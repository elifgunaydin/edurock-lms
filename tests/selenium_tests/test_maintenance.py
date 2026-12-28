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

def test_maintenance_sayfasi_ana_metinler(driver):
    """Senaryo 4: Bakım sayfasındaki kritik metinlerin ve başlıkların kontrolü"""
    driver.get("http://localhost:3000/maintenance")
    
    wait = WebDriverWait(driver, 10)
    
    # "Under Maintenance" başlığının görünürlüğünü kontrol et
    h1_title = wait.until(EC.visibility_of_element_located((By.TAG_NAME, "h1")))
    assert "Under Maintenance" in h1_title.text, "Ana başlık (H1) hatalı veya bulunamadı!"
    
    # Alt açıklama metnini kontrol et
    page_text = driver.find_element(By.TAG_NAME, "body").text
    assert "currently under maintenance" in page_text, "Bakım açıklama metni sayfada yer almıyor!"

def test_countdown_sayac_yapisi_ve_haneler(driver):
    """Senaryo 5: Geri sayım sayacındaki Gün, Saat, Dakika, Saniye bloklarının varlığı"""
    driver.get("http://localhost:3000/maintenance")
    
    wait = WebDriverWait(driver, 10)
    
    # Countdown konteynerini bul
    countdown_container = wait.until(EC.presence_of_element_located((By.CLASS_NAME, "countdown")))
    
    # Blok etiketlerini kontrol et (Days, Hrs, Min, Sec)
    labels = countdown_container.text
    assert "Days" in labels, "Gün bloğu eksik!"
    assert "Hrs" in labels, "Saat bloğu eksik!"
    assert "Min" in labels, "Dakika bloğu eksik!"
    assert "Sec" in labels, "Saniye bloğu eksik!"

def test_sayac_dinamik_calisma_kontrolü(driver):
    """Senaryo 6: Saniye hanesinin değişip değişmediğini kontrol ederek dinamizmi test eder"""
    driver.get("http://localhost:3000/maintenance")
    
    wait = WebDriverWait(driver, 10)
    
    # Saniye hanesini bul (Son kutucuk)
    # Kodunda hepsinde 'count' class'ı olduğu için liste olarak alıp sonuncuyu seçiyoruz
    seconds_element = wait.until(EC.presence_of_all_elements_located((By.CLASS_NAME, "count")))[-1]
    
    first_value = seconds_element.text
    
    # 2 saniye bekle
    time.sleep(2)
    
    second_value = seconds_element.text
    
    # Eğer geri sayım çalışıyorsa ilk okunan değer ile ikinci farklı olmalı
    assert first_value != second_value, "Geri sayım sayacı donmuş durumda, saniyeler ilerlemiyor!"

def test_maintenance_sayfasi_responsive_konteyner(driver):
    """Senaryo 7: Konteynerin ekranı tam kaplayıp kaplamadığının kontrolü"""
    driver.get("http://localhost:3000/maintenance")
    
    # page.tsx içinde 'w-screen h-screen' class'ına sahip div'i kontrol et
    main_container = driver.find_element(By.CSS_SELECTOR, ".container.w-screen.h-screen")
    assert main_container.is_displayed(), "Responsive ana konteyner görüntülenemedi!"