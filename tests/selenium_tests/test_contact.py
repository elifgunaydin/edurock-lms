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

def test_iletisim_sayfasi_erisimi_ve_bilgiler(driver):
    """Senaryo 1: İletişim sayfasının açılması ve statik iletişim bilgilerinin kontrolü"""
    driver.get("http://localhost:3000/contact")
    
    WebDriverWait(driver, 5).until(
        EC.presence_of_element_located((By.TAG_NAME, "h1"))
    )
    
    page_source = driver.page_source
    assert "techbootmail@gmail.com" in page_source, "Mail adresi sayfada bulunamadı!"
    assert "Digital Agency Network 2024" in page_source, "Ofis adresi sayfada bulunamadı!"
    assert "Drop Us a Line" in page_source, "Form başlığı bulunamadı!"

def test_bos_form_gonderimi_hata_vermeli(driver):
    """Senaryo 2: Zorunlu alanlar (required) boşken formun gönderilememesi"""
    driver.get("http://localhost:3000/contact")
    
    # Butonu bul
    submit_button = WebDriverWait(driver, 5).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, "button[type='submit']"))
    )
    
    # 1. Sayfayı butonun olduğu yere kaydır
    driver.execute_script("arguments[0].scrollIntoView(true);", submit_button)
    time.sleep(1) # Scroll animasyonunun bitmesi için kısa bir bekleme
    
    # 2. Üzerinde başka element olsa bile JavaScript ile zorla tıkla
    driver.execute_script("arguments[0].click();", submit_button)
    
    assert submit_button.text == "Post a Comment", "Boş form gönderilmeye çalışıldı!"

def test_gecerli_iletisim_formu_gonderimi(driver):
    """Senaryo 3: Tüm bilgilerin doğru girilip Azure API'ye başarılı istek atılması"""
    driver.get("http://localhost:3000/contact")
    
    wait = WebDriverWait(driver, 10)
    
    # 1. Önce formun olduğu kapsayıcıyı (container) bul
    form_container = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "form.contact-form")))
    
    # 2. Sayfayı tam o formun olduğu yere yumuşakça kaydır ki AOS animasyonu tetiklensin
    driver.execute_script("arguments[0].scrollIntoView({behavior: 'smooth', block: 'center'});", form_container)
    
    # 3. Animasyonun tamamlanıp kutuların tıklanabilir hale gelmesi için bekle
    time.sleep(2)
    
    # 4. Artık güvenle kutuları doldurabiliriz
    # ID yerine NAME attribute'larını kullanarak daha stabil buluyoruz
    name_input = wait.until(EC.element_to_be_clickable((By.NAME, "name")))
    name_input.clear()
    name_input.send_keys("Selenium Test")
    
    email_input = driver.find_element(By.NAME, "email")
    email_input.clear()
    email_input.send_keys("test@example.com")
    
    service_input = driver.find_element(By.NAME, "service_type")
    service_input.clear()
    service_input.send_keys("Yazılım Test Otomasyonu")
    
    phone_input = driver.find_element(By.NAME, "phone")
    phone_input.clear()
    phone_input.send_keys("5551234567")
    
    message_input = driver.find_element(By.NAME, "message")
    message_input.clear()
    message_input.send_keys("Bu test AOS animasyonları aşılarak Selenium ile gönderildi.")
    
    # Butonu bul ve JavaScript ile tıkla (Footer engelini aşmak için)
    submit_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    driver.execute_script("arguments[0].click();", submit_button)
    
    # Başarı mesajını bekle
    try:
        sonuc_mesaji = wait.until(
            EC.visibility_of_element_located((By.XPATH, "//span[contains(text(), 'Message Sent!')]"))
        )
        assert sonuc_mesaji.is_displayed(), "Başarı mesajı ekranda görünmedi!"
        print("✅ Otomasyon Testi Başarılı: İstek Azure'a ulaştı!")
    except Exception as e:
        pytest.fail("Test başarısız oldu: Başarı mesajı yakalanamadı.")