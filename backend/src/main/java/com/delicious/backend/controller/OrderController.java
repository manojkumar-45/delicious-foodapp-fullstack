package com.delicious.backend.controller;


import  com.delicious.backend.model.Customer;
import  com.delicious.backend.service.OrderService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public Customer saveOrder(@RequestBody Customer customer) {
        return orderService.saveOrder(customer);
    }
}
