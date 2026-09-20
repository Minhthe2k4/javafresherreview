package com.ecommerce.sb_ecommerce.service;


import com.ecommerce.sb_ecommerce.payload.AnalyticsResponse;
import com.ecommerce.sb_ecommerce.repository.OrderRepository;
import com.ecommerce.sb_ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AnalyticsServiceImpl implements AnalyticsService{

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;


    @Override
    public AnalyticsResponse getAnalyticsData() {
        AnalyticsResponse analyticsResponse = new AnalyticsResponse();

        long productCount = productRepository.count();

        long totalOrders = orderRepository.count();

        Double totalRevenue = orderRepository.getTotalRevenue();

        analyticsResponse.setProductCount(String.valueOf(productCount));
        analyticsResponse.setTotalOrder(String.valueOf(totalOrders));
        analyticsResponse.setTotalRevenue(String.valueOf(totalRevenue != null ? totalRevenue : 0));

        return analyticsResponse;
    }
}
