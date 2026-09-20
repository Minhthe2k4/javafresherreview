package car.example.bean;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class App {
    static void main() {
        // Load the spring context from XML configuration file => find beans
        // See this thing "<bean id="myBean" class="car.example.bean.MyBean" />" => use Reflection to call default constructor of class MyBean
        // Save in application context by Map<Key, Value>
        ApplicationContext context = new ClassPathXmlApplicationContext("applicationBeanContext.xml");

        //Make spring context load
        //Enter Application Context to find key = myBean
        //If found, it will get the value
        MyBean myBean = (MyBean) context.getBean("myBean");
        System.out.println(myBean);
    }
}
