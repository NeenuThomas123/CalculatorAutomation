package SampleAutomation;

import java.net.MalformedURLException;
import java.net.URL;
import java.time.Duration;

import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;

public class CreateContact {
    public static void main(String[] args) throws MalformedURLException, InterruptedException {

        URL url = new URL("http://127.0.0.1:4723/");
        UiAutomator2Options options = new UiAutomator2Options()
                .setPlatformName("Android")
                .setAutomationName("UiAutomator2")
                .setDeviceName("realme 8i")
                .setUdid("XSNFEEONPFZ5NRNZ")
                .setAppPackage("com.google.android.dialer")
                .setAppActivity("com.google.android.dialer.extensions.GoogleDialtactsActivity")
                .setNoReset(true)
                .setFullReset(false)
                .setNewCommandTimeout(Duration.ofSeconds(300));

        options.setCapability("ignoreHiddenApiPolicyError", true);

        AndroidDriver driver = new AndroidDriver(url, options);

        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));

      

    }
}