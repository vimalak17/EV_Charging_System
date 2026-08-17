from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()

driver.maximize_window()

driver.get("http://localhost:8000/dashboard.html")

time.sleep(2)

driver.find_element(By.LINK_TEXT,"Stations").click()

time.sleep(2)

driver.back()

driver.find_element(By.LINK_TEXT,"Booking").click()

time.sleep(2)

driver.back()

driver.find_element(By.LINK_TEXT,"Payment").click()

time.sleep(2)

driver.back()

driver.find_element(By.LINK_TEXT,"Profile").click()

time.sleep(2)

print("Dashboard Navigation Passed")

driver.quit()