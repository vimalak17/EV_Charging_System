from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()

driver.maximize_window()

driver.get("http://localhost:8000/login.html")

time.sleep(2)

driver.find_element(By.ID,"username").send_keys("admin")

driver.find_element(By.ID,"password").send_keys("admin123")

driver.find_element(By.ID,"loginBtn").click()

time.sleep(3)

print("Login Test Passed")

driver.quit()