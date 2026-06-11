package SampleCalcualtor;

import java.net.MalformedURLException;
import java.net.URL;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;

public class CalculatorAutomation {

	public static void main(String[] args) throws MalformedURLException {
		// TODO Auto-generated method stub
		
		URL url = new URL("http://127.0.0.1:4723/");

        UiAutomator2Options options = new UiAutomator2Options();
        
        options.setPlatformName("Android");
        options.setAutomationName("UiAutomator2");
        options.setDeviceName("realme 8i");
        options.setUdid("XSNFEEONPFZ5NRNZ");
        
        options.setAppPackage("com.coloros.calculator");
        options.setAppActivity("com.android.calculator2.Calculator");
        
        // FIXES
        options.setCapability("ignoreHiddenApiPolicyError", true);
        options.setCapability("skipDeviceInitialization", true);
        options.setCapability("skipServerInstallation", true);
        options.setNoReset(true);
        options.setFullReset(false);
        
        AndroidDriver driver = new AndroidDriver(url, options);
        
        
		WebElement four = driver.findElement(By.xpath("//*[contains(@text,'4')]"));
		WebElement one = driver.findElement(By.id("com.coloros.calculator:id/digit_1"));
		WebElement three = driver.findElement(By.id("com.coloros.calculator:id/digit_3"));

		WebElement addSymbol = driver.findElement(By.id("com.coloros.calculator:id/img_op_add"));

		WebElement five = driver.findElement(By.id("com.coloros.calculator:id/digit_5"));
		WebElement zero = driver.findElement(By.id("com.coloros.calculator:id/digit_0"));

		WebElement equalSymbol = driver.findElement(By.id("com.coloros.calculator:id/img_eq"));
        
		four.click();
		one.click();
		three.click();
		addSymbol.click();
		five.click();
		zero.click();
		equalSymbol.click();

		driver.quit();

	}

}
