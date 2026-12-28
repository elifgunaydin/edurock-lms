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

class TestEcommerceFlow:
    """E-Ticaret, Sepet ve Ödeme (Checkout) Testleri"""

    def test_1_cart_page_renders(self, driver):
        driver.get(f"{BASE_URL}/cart")
        wait_for_page_ready(driver)
        wait = WebDriverWait(driver, 10)
        
        main_content = wait.until(EC.presence_of_element_located((By.TAG_NAME, "main")))
        assert main_content.is_displayed(), "Sepet sayfası iskeleti yüklenemedi!"
        
        interactable_elements = driver.find_elements(By.XPATH, "//a | //button")
        assert len(interactable_elements) > 0, "Sepet sayfasında hiçbir etkileşimli eleman yok!"

    def test_2_checkout_page_returns_expected_error(self, driver):
        """MVP aşamasında Checkout sayfasının güvenli bir şekilde 404/Error sayfasına düştüğünü test eder."""
        driver.get(f"{BASE_URL}/checkout")
        wait_for_page_ready(driver)
        
        # Sayfada "404", "Not Found" veya "Error" metinlerinden birinin olduğunu doğruluyoruz
        page_source = driver.page_source.lower()
        is_error_page_handled = "404" in page_source or "not found" in page_source or "error" in page_source
        
        assert is_error_page_handled, "Checkout sayfası 404/Error sayfasına yönlendirmiyor veya sistem çöktü!"