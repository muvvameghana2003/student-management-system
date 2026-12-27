/*package com.training.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.ComponentScan;

import com.training.repository.StudentRepository;
import com.training.repository.StudentRepositoryImpl;
import com.training.service.StudentService;

@Configuration
public class AppConfig {

    @Bean
    public StudentRepository studentRepository() {
        return new StudentRepositoryImpl();
    }

    @Bean
    public StudentService studentService() {
        return new StudentService(studentRepository());
    }
}*/
package com.training.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.ComponentScan;

@Configuration
@ComponentScan(basePackages = "com.training")
public class AppConfig {

}
