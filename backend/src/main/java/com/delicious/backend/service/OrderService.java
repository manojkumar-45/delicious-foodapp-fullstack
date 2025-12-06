package com.delicious.backend.service;


import com.delicious.backend.model.Customer;
import com.delicious.backend.model.OrderItem;
import com.delicious.backend.repository.CustomerRepository;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    private final CustomerRepository customerRepository;

    public OrderService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public Customer saveOrder(Customer customer) {

        if (customer.getItems() != null) {
            for (OrderItem item : customer.getItems()) {
                item.setTotalPrice(item.getQuantity() * item.getItemPrice());
                item.setCustomer(customer);
            }
        }

        return customerRepository.save(customer);
    }
}
