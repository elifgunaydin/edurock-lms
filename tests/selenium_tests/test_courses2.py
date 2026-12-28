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

def click_element_js(driver, element):
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)
    time.sleep(0.5)
    driver.execute_script("arguments[0].click();", element)

class TestCourseFlow:
    """Kurs Listeleme ve Detay Sayfası Testleri"""

    def test_1_course_list_renders(self, driver):
        driver.get(f"{BASE_URL}/course-list")
        wait_for_page_ready(driver)
        wait = WebDriverWait(driver, 10)
        
        # Kurs kartlarının yüklendiğini teyit et (En az bir tane kurs başlığı (h5 veya h3) olmalı)
        course_cards = wait.until(EC.presence_of_all_elements_located((By.XPATH, "//a[contains(@href, '/course-details/')]")))
        assert len(course_cards) > 0, "Kurs listesi sayfasında kurs kartları yüklenmedi!"

    def test_2_navigate_to_course_details(self, driver):
        driver.get(f"{BASE_URL}/course-list")
        wait_for_page_ready(driver)
        wait = WebDriverWait(driver, 10)

        # Listedeki ilk kurs detay linkine tıkla
        first_course_link = wait.until(EC.element_to_be_clickable((By.XPATH, "(//a[contains(@href, '/course-details/')])[1]")))
        click_element_js(driver, first_course_link)

        # URL'in course-details içerdiğini doğrula
        wait.until(EC.url_contains("/course-details/"))
        wait_for_page_ready(driver)

        # Kurs detay sayfasında Curriculum (Müfredat) veya Instructor (Eğitmen) başlığının olduğunu doğrula
        details_section = wait.until(EC.visibility_of_element_located((By.XPATH, "//*[contains(text(), 'Curriculum') or contains(text(), 'Instructor')]")))
        assert details_section.is_displayed(), "Kurs detayları sayfası tam yüklenmedi!"