package com.campus.service;

import com.campus.dto.DashboardDTO;
import com.campus.entity.Booking;
import com.campus.repository.BookingRepository;
import com.campus.repository.ResourceRepository;
import com.campus.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {
    
    private final UserRepository userRepository;
    private final ResourceRepository resourceRepository;
    private final BookingRepository bookingRepository;
    
    public DashboardDTO getDashboardStats() {
        Long totalUsers = userRepository.countByDeletedFalse();
        Long totalResources = resourceRepository.count();
        Long totalBookings = bookingRepository.count();
        Long pendingBookings = bookingRepository.countByStatus(Booking.BookingStatus.PENDING);
        
        return new DashboardDTO(totalUsers, totalResources, totalBookings, pendingBookings);
    }
}
