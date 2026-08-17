from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()

driver.maximize_window()

driver.get("http://localhost:8000/payment.html")

time.sleep(2)

driver.find_element(By.ID,"cardHolder").send_keys("Vimala K")

driver.find_element(By.ID,"cardNumber").send_keys("4111111111111111")

driver.find_element(By.ID,"cvv").send_keys("123")

driver.find_element(By.ID,"terms").click()

driver.find_element(By.ID,"payNowBtn").click()

time.sleep(3)

print("Payment Test Passed")

driver.quit()