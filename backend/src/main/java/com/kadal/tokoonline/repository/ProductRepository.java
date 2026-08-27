package com.kadal.tokoonline.repository;

import com.kadal.tokoonline.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProductRepository extends JpaRepository<Product, Long> {

    Page<Product> findByNameContainingIgnoreCase(String name, Pageable pageable);

    Page<Product> findByCategoryId(Long categoryId, Pageable pageable);

    @Query("SELECT p FROM Product p WHERE " +
            "(:name IS NULL OR LOWER(p.name) LIKE LOWER(CAST(:name AS String))) AND " +
            "(:categoryId IS NULL OR p.category.id = :categoryId)")
    Page<Product> search(@Param("name") String name,
                         @Param("categoryId") Long categoryId,
                         Pageable pageable);
}
