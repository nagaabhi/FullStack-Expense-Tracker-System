package com.ExpenseTracker.System.TestApplication;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestApplication {

    @GetMapping("/expense/testApp")
    public String testApplications(){
        return "Application is running successfully";
    }
}
