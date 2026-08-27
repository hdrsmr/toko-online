package com.kadal.tokoonline.service;

import com.kadal.tokoonline.entity.Category;
import com.kadal.tokoonline.entity.Product;
import com.kadal.tokoonline.entity.User;
import com.kadal.tokoonline.repository.CategoryRepository;
import com.kadal.tokoonline.repository.ProductRepository;
import com.kadal.tokoonline.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.findByUsername("admin").isEmpty()) {
            User admin = User.builder()
                    .username("admin")
                    .email("admin@kadal.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role("ADMIN")
                    .build();
            userRepository.save(admin);
        }

        if (categoryRepository.count() == 0) {
            Category elektronik = categoryRepository.save(Category.builder()
                    .name("Elektronik").description("Alat elektronik").build());
            Category fashion = categoryRepository.save(Category.builder()
                    .name("Fashion").description("Pakaian dan aksesoris").build());

            productRepository.save(Product.builder()
                    .name("Kadal Mouse Wireless").description("Mouse wireless nyaman")
                    .price(java.math.BigDecimal.valueOf(150000)).stock(50)
                    .imageUrl("https://via.placeholder.com/150").category(elektronik).build());
            productRepository.save(Product.builder()
                    .name("Kaos Kadal").description("Kaos cotton combed")
                    .price(java.math.BigDecimal.valueOf(89000)).stock(100)
                    .imageUrl("https://via.placeholder.com/150").category(fashion).build());
        }
    }
}
