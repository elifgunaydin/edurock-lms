import os

import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

# --- AYARLAR ---
BASE_URL = "http://localhost:3000"

def login_password(variable):
    """Test hesabının şifresini ortam değişkeninden okur; tanımlı değilse testi atlar."""
    password = os.environ.get(variable)
    if not password:
        pytest.skip(f"{variable} tanımlı değil")
    return password


@pytest.fixture(scope="module")
def driver():
    """Tarayıcıyı başlatır ve testler bitince kapatır."""
    options = webdriver.ChromeOptions()
    options.add_argument('--window-size=1920,1080')
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(10)
    yield driver
    driver.quit()

# --- YARDIMCI FONKSİYONLAR ---

def wait_for_page_ready(driver):
    """React'in ve Preloader'ın tam yüklenmesi için statik ve dinamik bekleme."""
    time.sleep(1) # React render payı
    try:
        WebDriverWait(driver, 5).until(EC.invisibility_of_element_located((By.CSS_SELECTOR, "div.preloader")))
    except:
        pass

def get_visible_input(driver, name):
    """
    Sayfadaki aynı isimli inputlardan GÖRÜNÜR olanı bulana kadar bekler.
    Animasyon (fade-in) sürelerini tolere etmek için 10 saniyelik döngü kullanır.
    """
    end_time = time.time() + 10
    while time.time() < end_time:
        inputs = driver.find_elements(By.NAME, name)
        for inp in inputs:
            if inp.is_displayed():
                return inp
        time.sleep(0.5)
    raise Exception(f"10 saniye beklendi ama ekranda görünür '{name}' inputu bulunamadı!")

def click_element_js(driver, element):
    """Herhangi bir animasyon engelini aşarak doğrudan JavaScript ile tıklar."""
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)
    time.sleep(0.5)
    driver.execute_script("arguments[0].click();", element)

def clear_storage_and_refresh(driver):
    """Oturumu güvenle kapatır ve sayfayı yeniler."""
    driver.get(f"{BASE_URL}/login")
    wait_for_page_ready(driver)
    driver.execute_script("window.localStorage.clear();")
    driver.refresh()
    wait_for_page_ready(driver)
    
    try:
        login_tab = driver.find_element(By.XPATH, "//button[contains(text(), 'Login')]")
        click_element_js(driver, login_tab)
        time.sleep(1)
    except:
        pass

class TestAuthAndRouting:
    """Login, Kayıt Olma ve Dashboard Yönlendirme Testleri"""

    def test_1_login_page_renders_correctly(self, driver):
        driver.get(f"{BASE_URL}/login")
        wait_for_page_ready(driver)
        
        login_tab = driver.find_element(By.XPATH, "//button[contains(text(), 'Login')]")
        signup_tab = driver.find_element(By.XPATH, "//button[contains(text(), 'Sign up')]")
        
        assert login_tab.is_displayed(), "Login sekmesi görünmüyor."
        assert signup_tab.is_displayed(), "Sign Up sekmesi görünmüyor."

        # HATA ÇÖZÜMÜ: Animasyonun tam bittiğinden emin olmak için Login sekmesine JS ile tıkla
        click_element_js(driver, login_tab)
        time.sleep(1)

        username_input = get_visible_input(driver, "username")
        password_input = get_visible_input(driver, "password")
        
        assert username_input.is_displayed()
        assert password_input.is_displayed()

    def test_2_tab_switching_logic(self, driver):
        driver.get(f"{BASE_URL}/login")
        wait_for_page_ready(driver)

        signup_tab = driver.find_element(By.XPATH, "//button[contains(text(), 'Sign up')]")
        click_element_js(driver, signup_tab)
        time.sleep(1)

        first_name_input = get_visible_input(driver, "first_name")
        assert first_name_input.is_displayed(), "Sign up formuna geçiş yapılamadı."

        login_tab = driver.find_element(By.XPATH, "//button[contains(text(), 'Login')]")
        click_element_js(driver, login_tab)
        time.sleep(1)

        assert get_visible_input(driver, "username").is_displayed()

    def test_3_signup_password_mismatch(self, driver):
        driver.get(f"{BASE_URL}/login")
        wait_for_page_ready(driver)

        signup_tab = driver.find_element(By.XPATH, "//button[contains(text(), 'Sign up')]")
        click_element_js(driver, signup_tab)
        time.sleep(1)
        
        get_visible_input(driver, "first_name").send_keys("Test")
        get_visible_input(driver, "last_name").send_keys("Kullanici")
        get_visible_input(driver, "username").send_keys("test_kullanici")
        get_visible_input(driver, "email").send_keys("test@test.com")
        get_visible_input(driver, "password").send_keys("sifre123")
        get_visible_input(driver, "password_confirm").send_keys("farklisifre456")
        
        click_element_js(driver, driver.find_element(By.ID, "accept-pp"))
        click_element_js(driver, driver.find_element(By.XPATH, "//button[contains(text(), 'Sign Up')]"))

        wait = WebDriverWait(driver, 5)
        error_message = wait.until(EC.visibility_of_element_located((By.XPATH, "//div[contains(text(), 'eşleşmiyor')]")))
        assert error_message.is_displayed()

    def test_4_invalid_login_credentials(self, driver):
        clear_storage_and_refresh(driver)

        get_visible_input(driver, "username").send_keys("yanliskullanici")
        get_visible_input(driver, "password").send_keys("yanlissifre123")
        
        submit_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Log in')]")
        click_element_js(driver, submit_btn)

        wait = WebDriverWait(driver, 10)
        error_toast = wait.until(EC.visibility_of_element_located((By.XPATH, "//div[contains(@class, 'bg-red-100')]")))
        assert "Hatalı kullanıcı adı" in error_toast.text or error_toast.is_displayed()

    def test_5_successful_student_login_and_routing(self, driver):
        clear_storage_and_refresh(driver)

        get_visible_input(driver, "username").send_keys("ogrenci") 
        get_visible_input(driver, "password").send_keys(login_password("TEST_STUDENT_PASSWORD"))
        
        submit_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Log in')]")
        click_element_js(driver, submit_btn)

        WebDriverWait(driver, 10).until(EC.url_contains("/student-dashboard"))
        dashboard_title = WebDriverWait(driver, 10).until(EC.visibility_of_element_located((By.XPATH, "//h2[contains(text(), 'Summary') or contains(text(), 'Enrolled Courses')]")))
        assert dashboard_title.is_displayed()

    def test_6_successful_instructor_login_and_routing(self, driver):
        clear_storage_and_refresh(driver)

        get_visible_input(driver, "username").send_keys("egitmen") 
        get_visible_input(driver, "password").send_keys(login_password("TEST_INSTRUCTOR_PASSWORD"))
        
        submit_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Log in')]")
        click_element_js(driver, submit_btn)

        WebDriverWait(driver, 10).until(EC.url_contains("/instructor-dashboard"))
        dashboard_title = WebDriverWait(driver, 10).until(EC.visibility_of_element_located((By.XPATH, "//h2[contains(text(), 'Dashboard')]")))
        assert dashboard_title.is_displayed()

    def test_7_successful_admin_login_and_routing(self, driver):
        clear_storage_and_refresh(driver)

        get_visible_input(driver, "username").send_keys("admin") 
        get_visible_input(driver, "password").send_keys(login_password("TEST_ADMIN_PASSWORD"))
        
        submit_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Log in')]")
        click_element_js(driver, submit_btn)

        # HATA ÇÖZÜMÜ: Eğer hesap admin değilse ne olduğunu tespit etmek için try-except bloğu eklendi
        try:
            WebDriverWait(driver, 12).until(EC.url_contains("/admin-dashboard"))
            dashboard_title = WebDriverWait(driver, 10).until(EC.visibility_of_element_located((By.XPATH, "//h2[contains(text(), 'Dashboard Traffic')]")))
            assert dashboard_title.is_displayed()
        except:
            current_url = driver.current_url
            if "student-dashboard" in current_url:
                pytest.fail("HATA: Kullanıcı başarıyla giriş yaptı ancak /student-dashboard'a yönlendirildi! Django Admin üzerinden 'admin' kullanıcısına 'Staff Status' (is_staff) yetkisini vermeyi unutmuş olabilirsin.")
            else:
                pytest.fail(f"Zaman aşımı. Girilen bilgiler yanlış olabilir. Beklenen yönlendirme gerçekleşmedi. Mevcut URL: {current_url}")