package com.myheart.doctorstaff;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class DoctorStaffServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(DoctorStaffServiceApplication.class, args);
    }

    @GetMapping("/api/v1/doctors/health")
    public String health() {
        return "Doctor and Staff Service is up and running!";
    }
}
