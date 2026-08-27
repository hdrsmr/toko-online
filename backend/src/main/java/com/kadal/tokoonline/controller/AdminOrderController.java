package com.kadal.tokoonline.controller;

import com.kadal.tokoonline.dto.request.AdminUpdateStatusRequest;
import com.kadal.tokoonline.dto.response.OrderResponse;
import com.kadal.tokoonline.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/orders")
@RequiredArgsConstructor
public class AdminOrderController {

    private final OrderService orderService;

    @GetMapping
    public Page<OrderResponse> getAllOrders(@RequestParam(defaultValue = "0") int page,
                                            @RequestParam(defaultValue = "10") int size) {
        return orderService.getAllOrders(page, size);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<OrderResponse> updateStatus(@PathVariable Long id,
                                                      @Valid @RequestBody AdminUpdateStatusRequest request) {
        return ResponseEntity.ok(orderService.updateStatus(id, request));
    }
}
