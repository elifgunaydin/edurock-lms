import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

BASE_URL = "http://localhost:3000"

@pytest.fixture(scope="module")
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument('--window-size=1920,1080')
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(10)
    yield driver
    driver.quit()

def wait_for_page_ready(driver):
    time.sleep(1)
    try:
        WebDriverWait(driver, 5).until(EC.invisibility_of_element_located((By.CSS_SELECTOR, "div.preloader")))
    except:
        pass

class TestMiscPages:
    """Blog ve İletişim Sayfaları Testleri"""

    def test_1_blog_list_renders(self, driver):
        driver.get(f"{BASE_URL}/blog")
        wait_for_page_ready(driver)
        wait = WebDriverWait(driver, 10)
        
        # Blog sayfasında blog resimleri veya linkleri olmalı
        blog_links = wait.until(EC.presence_of_all_elements_located((By.XPATH, "//a[contains(@href, '/blog')]")))
        assert len(blog_links) > 0, "Blog listesi yüklenmedi!"

    def test_2_contact_page_form_exists(self, driver):
        driver.get(f"{BASE_URL}/contact")
        wait_for_page_ready(driver)
        wait = WebDriverWait(driver, 10)

        # 1. Formu görebilmek için sayfayı biraz aşağı kaydırıyoruz
        driver.execute_script("window.scrollBy(0, 600);")
        time.sleep(1)

        # 2. <form> etiketi yerine sayfadaki <input> veya <textarea> (Mesaj kutusu) etiketlerini arıyoruz
        inputs = wait.until(EC.presence_of_all_elements_located((By.XPATH, "//input | //textarea")))
        
        # Ekranda gerçekten görünenleri filtreliyoruz
        visible_inputs = [inp for inp in inputs if inp.is_displayed()]
        assert len(visible_inputs) > 0, "İletişim sayfasında hiçbir veri giriş alanı bulunamadı!"

        # 3. İlk görünür input'a odaklanıp veri girilebildiğini test ediyoruz
        first_input = visible_inputs[0]
        driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", first_input)
        time.sleep(0.5)
        
        first_input.send_keys("Test Kullanıcısı")
        assert len(first_input.get_attribute("value")) > 0, "İletişim formuna klavye ile veri girilemiyor!"