package com.barbershop.controller;

import com.barbershop.service.StripePaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@CrossOrigin(origins = "${app.cors.allowed-origins}")
public class PaymentController {
    
    private final StripePaymentService stripePaymentService;
    
    @PostMapping("/create-payment-intent")
    public ResponseEntity<Map<String, Object>> createPaymentIntent(@RequestBody Map<String, Object> request) {
        try {
            BigDecimal amount = new BigDecimal(request.get("amount").toString());
            String currency = (String) request.get("currency");
            
            var paymentIntent = stripePaymentService.createPaymentIntent(amount, currency);
            
            Map<String, Object> response = Map.of(
                "clientSecret", paymentIntent.getClientSecret(),
                "paymentIntentId", paymentIntent.getId()
            );
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping("/confirm/{paymentIntentId}")
    public ResponseEntity<Map<String, Object>> confirmPayment(@PathVariable String paymentIntentId) {
        try {
            var paymentIntent = stripePaymentService.confirmPaymentIntent(paymentIntentId);
            return ResponseEntity.ok(Map.of("status", paymentIntent.getStatus()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping("/cancel/{paymentIntentId}")
    public ResponseEntity<Map<String, Object>> cancelPayment(@PathVariable String paymentIntentId) {
        try {
            var paymentIntent = stripePaymentService.cancelPaymentIntent(paymentIntentId);
            return ResponseEntity.ok(Map.of("status", paymentIntent.getStatus()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
