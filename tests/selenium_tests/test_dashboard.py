import os

import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

BASE_URL = "http://localhost:3000"

def login_password(variable):
    """Test hesabının şifresini ortam değişkeninden okur; tanımlı değilse testi atlar."""
    password = os.environ.get(variable)
    if not password:
        pytest.skip(f"{variable} tanımlı değil")
    return password


@pytest.fixture(scope="module")
def driver():
    """Tüm testler boyunca aynı tarayıcı oturumunu (session) açık tutar."""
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

def activate_login_tab(driver, wait):
    try:
        login_tab = wait.until(EC.presence_of_element_located((By.XPATH, "//button[contains(text(), 'Login')]")))
        click_element_js(driver, login_tab)
        time.sleep(1)
    except:
        pass

def get_visible_input(driver, name):
    end_time = time.time() + 10
    while time.time() < end_time:
        inputs = driver.find_elements(By.NAME, name)
        for inp in inputs:
            if inp.is_displayed():
                return inp
        time.sleep(0.5)
    raise Exception(f"Input '{name}' bulunamadı!")

def click_element_js(driver, element):
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)
    time.sleep(0.5)
    driver.execute_script("arguments[0].click();", element)

class TestStudentDashboard:
    """Öğrenci Dashboard'u İçerik ve Menü Fonksiyonları Testi"""

    def test_1_login_and_reach_dashboard(self, driver):
        driver.get(f"{BASE_URL}/login")
        wait_for_page_ready(driver)
        wait = WebDriverWait(driver, 10)
        
        activate_login_tab(driver, wait)
        
        # ORAYA KENDİ ÖĞRENCİ HESABINI YAZ
        get_visible_input(driver, "username").send_keys("ogrenci")
        get_visible_input(driver, "password").send_keys(login_password("TEST_STUDENT_PASSWORD"))
        
        submit_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'Log in')]")
        click_element_js(driver, submit_btn)

        WebDriverWait(driver, 10).until(EC.url_contains("/student-dashboard"))
        wait_for_page_ready(driver)
        assert "/student-dashboard" in driver.current_url

    def test_2_dashboard_user_greeting(self, driver):
        wait = WebDriverWait(driver, 10)
        greeting_element = wait.until(EC.visibility_of_element_located((By.XPATH, "//h5[contains(text(), 'HELLO')]")))
        assert greeting_element.is_displayed()
        assert len(greeting_element.text) > 5

    def test_3_dashboard_stats_loaded(self, driver):
        wait = WebDriverWait(driver, 10)
        stat_numbers = wait.until(EC.presence_of_all_elements_located((By.CSS_SELECTOR, "p.text-size-34")))
        
        assert len(stat_numbers) >= 3
        for stat in stat_numbers:
            assert stat.text != ""

    def test_4_sidebar_navigation_to_profile(self, driver):
        """Sol menüden My Profile sekmesine tıklayıp sayfa değişimini test eder."""
        wait = WebDriverWait(driver, 10)
        
        # HATA ÇÖZÜMÜ BURADA: Artık linkin hedefini arıyoruz!
        profile_links = wait.until(EC.presence_of_all_elements_located((By.XPATH, "//a[contains(@href, '/student-profile')]")))
        
        clicked = False
        for link in profile_links:
            if link.is_displayed():
                click_element_js(driver, link)
                clicked = True
                break
                
        assert clicked, "Ekranda görünür bir 'My Profile' butonu bulunamadı!"

        WebDriverWait(driver, 10).until(EC.url_contains("/student-profile"))
        wait_for_page_ready(driver)
        
        registration_label = wait.until(EC.visibility_of_element_located((By.XPATH, "//span[contains(text(), 'Registration Date')]")))
        assert registration_label.is_displayed()

    def test_5_logout_functionality(self, driver):
        wait = WebDriverWait(driver, 10)
        logout_btn = wait.until(EC.presence_of_element_located((By.XPATH, "//button[contains(text(), 'Logout')]")))
        click_element_js(driver, logout_btn)

        WebDriverWait(driver, 10).until(EC.url_contains("/login"))
        wait_for_page_ready(driver)
        
        token = driver.execute_script("return window.localStorage.getItem('token');")
        assert token is None