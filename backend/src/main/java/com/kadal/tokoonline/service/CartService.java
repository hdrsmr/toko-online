package com.kadal.tokoonline.service;

import com.kadal.tokoonline.dto.request.CartItemRequest;
import com.kadal.tokoonline.dto.request.UpdateCartItemRequest;
import com.kadal.tokoonline.dto.response.CartItemResponse;
import com.kadal.tokoonline.dto.response.CartResponse;
import com.kadal.tokoonline.entity.*;
import com.kadal.tokoonline.exception.ResourceNotFoundException;
import com.kadal.tokoonline.repository.CartRepository;
import com.kadal.tokoonline.repository.ProductRepository;
import com.kadal.tokoonline.repository.UserRepository;
import com.kadal.tokoonline.security.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional
    public CartResponse getCart() {
        return toResponse(getOrCreateCart(currentUser()));
    }

    @Transactional
    public CartResponse addItem(CartItemRequest request) {
        User user = currentUser();
        Cart cart = getOrCreateCart(user);
        Product product = productRepository.findById(request.productId())
                .orElseThrow(() -> new ResourceNotFoundException("Produk tidak ditemukan: " + request.productId()));

        CartItem item = cart.getItems().stream()
                .filter(i -> i.getProduct().getId().equals(product.getId()))
                .findFirst()
                .orElse(null);

        if (item == null) {
            item = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .quantity(0)
                    .build();
            cart.getItems().add(item);
        }
        item.setQuantity(item.getQuantity() + request.quantity());
        cartRepository.save(cart);
        return toResponse(cart);
    }

    @Transactional
    public CartResponse updateItem(Long cartItemId, UpdateCartItemRequest request) {
        Cart cart = getOrCreateCart(currentUser());
        CartItem item = cart.getItems().stream()
                .filter(i -> i.getId().equals(cartItemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Item cart tidak ditemukan: " + cartItemId));
        item.setQuantity(request.quantity());
        cartRepository.save(cart);
        return toResponse(cart);
    }

    @Transactional
    public CartResponse removeItem(Long cartItemId) {
        Cart cart = getOrCreateCart(currentUser());
        cart.getItems().removeIf(i -> i.getId().equals(cartItemId));
        cartRepository.save(cart);
        return toResponse(cart);
    }

    private Cart getOrCreateCart(User user) {
        return cartRepository.findByUserId(user.getId())
                .orElseGet(() -> cartRepository.save(Cart.builder().user(user).items(new ArrayList<>()).build()));
    }

    private User currentUser() {
        String username = SecurityUtils.getCurrentUsername();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User tidak ditemukan"));
    }

    private CartResponse toResponse(Cart cart) {
        List<CartItemResponse> items = cart.getItems().stream().map(i -> {
            BigDecimal price = i.getProduct().getPrice();
            BigDecimal subtotal = price.multiply(BigDecimal.valueOf(i.getQuantity()));
            return new CartItemResponse(
                    i.getId(),
                    i.getProduct().getId(),
                    i.getProduct().getName(),
                    i.getProduct().getImageUrl(),
                    price,
                    i.getQuantity(),
                    subtotal);
        }).toList();
        BigDecimal total = items.stream()
                .map(CartItemResponse::subtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return new CartResponse(cart.getId(), items, total);
    }
}
