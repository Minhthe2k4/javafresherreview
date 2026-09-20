package com.example.FirstSpring;


import org.springframework.web.bind.annotation.*;


@RestController //ready to use MVC to handle web requests //ResponseBody + Controller
public class HelloController {

    @GetMapping("/hello")
    public HelloResponse hello() {
        return new HelloResponse("Hello world"); //convert object classes into JSON response (by calling the getter on the object)
    }

    //Help to convert info clients sent in JSON format -> java object including group (key, value)
    //Put data into the implementation of the function
    @PostMapping("/hello")
    public HelloResponse helloPost(@RequestBody String name) {
        return new HelloResponse("Hello " + name);
    }



    //@PathVariable is used to handle the template variables in the request URL
    //It will bind the method param to the URI template variable
    //@PathVariable is used to pass "name" to the dynamic path(specifically the dynamic param)
    @GetMapping("/hello/{name}") //called the dynamic param
    public HelloResponse helloParam(@PathVariable String name) {
        return new HelloResponse(name); //convert object classes into JSON response (by calling the getter on the object)
    }

}
