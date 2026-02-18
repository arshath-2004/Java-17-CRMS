package com.campus.config;

import com.campus.entity.Resource;
import com.campus.entity.User;
import com.campus.repository.ResourceRepository;
import com.campus.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(ResourceRepository resourceRepository, 
                                   UserRepository userRepository,
                                   PasswordEncoder passwordEncoder) {
        return args -> {
            // Create admin user
            if (userRepository.findByEmail("admin@campus.com").isEmpty()) {
                User admin = new User();
                admin.setName("Admin User");
                admin.setEmail("admin@campus.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole(User.Role.ADMIN);
                admin.setStatus(User.Status.ACTIVE);
                admin.setCreatedAt(LocalDateTime.now());
                admin.setDeleted(false);
                userRepository.save(admin);
                System.out.println("✓ Admin user created: admin@campus.com / admin123");
            }

            // Create sample resources if none exist
            if (resourceRepository.count() == 0) {
                // Labs
                Resource lab1 = new Resource();
                lab1.setName("Computer Lab 1");
                lab1.setType(Resource.ResourceType.LAB);
                lab1.setCapacity(40);
                lab1.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(lab1);

                Resource lab2 = new Resource();
                lab2.setName("Computer Lab 2");
                lab2.setType(Resource.ResourceType.LAB);
                lab2.setCapacity(35);
                lab2.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(lab2);

                Resource lab3 = new Resource();
                lab3.setName("Physics Lab");
                lab3.setType(Resource.ResourceType.LAB);
                lab3.setCapacity(30);
                lab3.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(lab3);

                Resource lab4 = new Resource();
                lab4.setName("Chemistry Lab");
                lab4.setType(Resource.ResourceType.LAB);
                lab4.setCapacity(25);
                lab4.setStatus(Resource.ResourceStatus.UNAVAILABLE);
                resourceRepository.save(lab4);

                // Classrooms
                Resource classroom1 = new Resource();
                classroom1.setName("Classroom A101");
                classroom1.setType(Resource.ResourceType.CLASSROOM);
                classroom1.setCapacity(50);
                classroom1.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(classroom1);

                Resource classroom2 = new Resource();
                classroom2.setName("Classroom B202");
                classroom2.setType(Resource.ResourceType.CLASSROOM);
                classroom2.setCapacity(45);
                classroom2.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(classroom2);

                Resource classroom3 = new Resource();
                classroom3.setName("Classroom C303");
                classroom3.setType(Resource.ResourceType.CLASSROOM);
                classroom3.setCapacity(60);
                classroom3.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(classroom3);

                // Event Halls
                Resource hall1 = new Resource();
                hall1.setName("Main Auditorium");
                hall1.setType(Resource.ResourceType.EVENT_HALL);
                hall1.setCapacity(200);
                hall1.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(hall1);

                Resource hall2 = new Resource();
                hall2.setName("Conference Hall");
                hall2.setType(Resource.ResourceType.EVENT_HALL);
                hall2.setCapacity(100);
                hall2.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(hall2);

                Resource hall3 = new Resource();
                hall3.setName("Seminar Hall");
                hall3.setType(Resource.ResourceType.EVENT_HALL);
                hall3.setCapacity(80);
                hall3.setStatus(Resource.ResourceStatus.AVAILABLE);
                resourceRepository.save(hall3);

                System.out.println("✓ Sample resources created: 10 resources added");
            }
        };
    }
}
