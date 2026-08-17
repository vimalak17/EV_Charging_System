from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
import time

driver = webdriver.Chrome()

driver.maximize_window()

driver.get("http://localhost:8000/stations.html")

time.sleep(2)

Select(driver.find_element(By.ID,"city")).select_by_visible_text("Chennai")

driver.find_element(By.ID,"area").send_keys("Guindy")

driver.find_element(By.ID,"searchBtn").click()

time.sleep(2)

driver.find_element(By.ID,"bookStation1").click()

time.sleep(3)

print("Station Test Passed")

driver.quit()