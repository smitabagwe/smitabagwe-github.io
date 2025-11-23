from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()
driver.get("file:///C:/Users/sachi/OneDrive/Desktop/Sherwin/my_projects/index.html")

time.sleep(2)


button = driver.find_element(By.TAG_NAME, "button")
button.click()


time.sleep(2)
driver.quit()