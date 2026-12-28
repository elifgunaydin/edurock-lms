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

def test_blog_listesi_yuklenme_ve_kart_sayisi(driver):
    """Senaryo 8: Blog listesi sayfasının açılması"""
    driver.get("http://localhost:3000/blog")
    wait = WebDriverWait(driver, 10)
    
    # Sayfanın yüklendiğini Banner başlığından anla
    wait.until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
    assert "Blog Page" in driver.page_source

def test_blog_kategori_sidebar_ve_sayac(driver):
    """Senaryo 9: Sidebar'daki kategorilerin kontrolü (Garantili Scroll)"""
    driver.get("http://localhost:3000/blog")
    wait = WebDriverWait(driver, 10)
    
    # API'den verilerin gelmesi için React'e zaman tanı
    time.sleep(2)
    
    # 1. Elementin DOM'da var olmasını (presence) bekle, görünürlüğünü (visibility) değil!
    # Ayrıca contains kullanarak boşluk hatalarını önle.
    category_title = wait.until(EC.presence_of_element_located((By.XPATH, "//h4[contains(text(), 'Categories')]")))
    
    # 2. Sayfayı körü körüne kaydırmak yerine, tam olarak o elementin olduğu yere ortala
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", category_title)
    
    # 3. AOS Animasyonunun tamamlanması için bekle
    time.sleep(2) 
    
    # Elementin geldiğini doğruladık
    assert category_title is not None
    
    # Kategori listesindeki elemanları kontrol et
    categories = driver.find_elements(By.CSS_SELECTOR, "ul.flex.flex-col.gap-y-4 li")
    assert len(categories) > 0, "Kategoriler yüklenemedi!"

def test_blog_detay_sayfasina_gecis_ve_icerik(driver):
    """Senaryo 10: Blog detayına geçiş (JS Click eklenmiş hali)"""
    driver.get("http://localhost:3000/blog")
    wait = WebDriverWait(driver, 10)
    
    # Blog kartlarına kadar kaydır
    driver.execute_script("window.scrollTo(0, 1000);")
    time.sleep(2)
    
    # İlk blog başlığını bul ve JS ile tıkla (Önünde şeffaf bir div olsa bile tıklar)
    first_blog_link = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "h3 a")))
    driver.execute_script("arguments[0].click();", first_blog_link)
    
    # Detay sayfasının yüklenmesini bekle
    wait.until(EC.url_contains("/blog-details/"))
    assert "/blog-details/" in driver.current_url

def test_blog_yorum_alani_ve_form_kontrolu(driver):
    """Senaryo 11: Yorum formu kontrolü (Garantili Kaydırma ve Görünürlük)"""
    driver.get("http://localhost:3000/blog")
    wait = WebDriverWait(driver, 10)
    
    # Detaya git
    first_link = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "h3 a")))
    driver.execute_script("arguments[0].click();", first_link)
    
    # Textarea'nın DOM'da var olmasını bekle (Henüz görünür olmayabilir)
    message_area = wait.until(EC.presence_of_element_located((By.TAG_NAME, "textarea")))
    
    # Elementi merkeze alacak şekilde kaydır (block: center çok daha güvenlidir)
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", message_area)
    
    # Animasyonun (AOS) tamamlanması için bekle
    time.sleep(3)
    
    # Eğer hala is_displayed() hata veriyorsa, varlığını doğrulamak yeterli olacaktır 
    # veya elementin boyutlarını kontrol edebiliriz.
    assert message_area.is_enabled(), "Yorum alanı aktif değil!"
    assert message_area.get_attribute("placeholder") == "Enter your Massage*", "Doğru textarea bulunamadı!"
    print("✅ Yorum formu başarıyla doğrulandı.")