package com.kadal.tokoonline.controller;

import com.kadal.tokoonline.dto.request.CartItemRequest;
import com.kadal.tokoonline.dto.request.UpdateCartItemRequest;
import com.kadal.tokoonline.dto.response.CartResponse;
import com.kadal.tokoonline.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public CartResponse getCart() {
        return cartService.getCart();
    }

    @PostMapping
    public CartResponse addItem(@Valid @RequestBody CartItemRequest request) {
        return cartService.addItem(request);
    }

    @PutMapping("/{cartItemId}")
    public CartResponse updateItem(@PathVariable Long cartItemId, @Valid @RequestBody UpdateCartItemRequest request) {
        return cartService.updateItem(cartItemId, request);
    }

    @DeleteMapping("/{cartItemId}")
    public CartResponse removeItem(@PathVariable Long cartItemId) {
        return cartService.removeItem(cartItemId);
    }
}
