from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()

driver.maximize_window()

driver.get("http://localhost:8000/booking.html")

time.sleep(2)

driver.find_element(By.ID,"customerName").send_keys("Vimala K")

driver.find_element(By.ID,"vehicleNumber").send_keys("TN01AB1234")

driver.find_element(By.ID,"submitBooking").click()

time.sleep(3)

print("Booking Test Passed")

driver.quit()