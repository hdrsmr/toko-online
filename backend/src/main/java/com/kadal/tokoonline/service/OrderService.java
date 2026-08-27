package com.kadal.tokoonline.service;

import com.kadal.tokoonline.dto.request.AdminUpdateStatusRequest;
import com.kadal.tokoonline.dto.response.OrderItemResponse;
import com.kadal.tokoonline.dto.response.OrderResponse;
import com.kadal.tokoonline.entity.*;
import com.kadal.tokoonline.exception.ResourceNotFoundException;
import com.kadal.tokoonline.repository.CartRepository;
import com.kadal.tokoonline.repository.OrderRepository;
import com.kadal.tokoonline.repository.ProductRepository;
import com.kadal.tokoonline.repository.UserRepository;
import com.kadal.tokoonline.security.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional
    public OrderResponse checkout() {
        User user = currentUser();
        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Keranjang kosong"));

        if (cart.getItems().isEmpty()) {
            throw new IllegalArgumentException("Keranjang kosong");
        }

        Order order = Order.builder()
                .user(user)
                .status("PENDING")
                .items(new ArrayList<>())
                .build();

        BigDecimal total = BigDecimal.ZERO;
        for (CartItem ci : cart.getItems()) {
            Product product = ci.getProduct();
            if (product.getStock() < ci.getQuantity()) {
                throw new IllegalArgumentException("Stok tidak cukup untuk produk: " + product.getName());
            }
            product.setStock(product.getStock() - ci.getQuantity());
            productRepository.save(product);

            BigDecimal subtotal = product.getPrice().multiply(BigDecimal.valueOf(ci.getQuantity()));
            total = total.add(subtotal);

            OrderItem oi = OrderItem.builder()
                    .order(order)
                    .productId(product.getId())
                    .productName(product.getName())
                    .price(product.getPrice())
                    .quantity(ci.getQuantity())
                    .subtotal(subtotal)
                    .build();
            order.getItems().add(oi);
        }
        order.setTotalPrice(total);
        order = orderRepository.save(order);

        cartRepository.delete(cart);

        return toResponse(order);
    }

    public List<OrderResponse> getMyOrders() {
        User user = currentUser();
        return orderRepository.findByUserId(user.getId(), PageRequest.of(0, 100, Sort.by(Sort.Direction.DESC, "createdAt")))
                .map(this::toResponse)
                .toList();
    }

    public OrderResponse getMyOrder(Long id) {
        User user = currentUser();
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pesanan tidak ditemukan: " + id));
        if (!order.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Pesanan tidak ditemukan: " + id);
        }
        return toResponse(order);
    }

    @PreAuthorize("hasRole('ADMIN')")
    public Page<OrderResponse> getAllOrders(int page, int size) {
        PageRequest pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        return orderRepository.findAll(pageable).map(this::toResponse);
    }

    @PreAuthorize("hasRole('ADMIN')")
    public OrderResponse updateStatus(Long id, AdminUpdateStatusRequest request) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pesanan tidak ditemukan: " + id));
        order.setStatus(request.status());
        return toResponse(orderRepository.save(order));
    }

    private User currentUser() {
        String username = SecurityUtils.getCurrentUsername();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User tidak ditemukan"));
    }

    private OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream().map(oi -> new OrderItemResponse(
                oi.getProductId(),
                oi.getProductName(),
                oi.getPrice(),
                oi.getQuantity(),
                oi.getSubtotal())).toList();
        return new OrderResponse(
                order.getId(),
                order.getTotalPrice(),
                order.getStatus(),
                order.getCreatedAt(),
                items);
    }
}
