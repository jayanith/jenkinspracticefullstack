package com.example.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

@SpringBootApplication
public class SampleInventorySpringBootApplication extends SpringBootServletInitializer {
  public static void main(String[] args) {
    SpringApplication.run(SampleInventorySpringBootApplication.class, args);
    System.out.println("Happy Hacking");
  }

  @Override
  protected SpringApplicationBuilder configure(SpringApplicationBuilder application) {
    return application.sources(SampleInventorySpringBootApplication.class);
  }
}
