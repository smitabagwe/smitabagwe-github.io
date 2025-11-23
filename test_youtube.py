from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.service import Service
import time

def test_youtube_search():
    # Initialize browser (Selenium Manager auto-handles the driver)
    driver = webdriver.Chrome()

    try:
        # 1. Open YouTube
        driver.get("https://www.youtube.com")
        driver.maximize_window()
        time.sleep(2)

        # 2. Find the search box
        search_box = driver.find_element(By.NAME, "search_query")

        # 3. Enter search text
        search_box.send_keys("Ram Raksha Strotra")
        search_box.send_keys(Keys.RETURN)
        time.sleep(3)

        # 4. Verify results appear
        results = driver.find_elements(By.ID, "video-title")
        assert len(results) > 0, "No search results found!"

    finally:
        # 5. Close the browser
        driver.quit()


if __name__ == "__main__":
    test_youtube_search()
