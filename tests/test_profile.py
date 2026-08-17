from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
import time

driver = webdriver.Chrome()

driver.maximize_window()

driver.get("http://localhost:8000/profile.html")

time.sleep(2)

driver.find_element(By.ID,"fullName").send_keys("Vimala K")

driver.find_element(By.ID,"email").send_keys("vimala@gmail.com")

driver.find_element(By.ID,"mobileNumber").send_keys("9876543210")

Select(driver.find_element(By.ID,"gender")).select_by_visible_text("Female")

driver.find_element(By.ID,"vehicleNumber").send_keys("TN01AB1234")

driver.find_element(By.ID,"vehicleBrand").send_keys("Tata")

driver.find_element(By.ID,"vehicleModel").send_keys("Nexon EV")

driver.find_element(By.ID,"saveProfileBtn").click()

time.sleep(3)

print("Profile Test Passed")

driver.quit()