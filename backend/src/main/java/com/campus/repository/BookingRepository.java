package com.campus.repository;

import com.campus.entity.Booking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    boolean existsByResourceIdAndBookingDateAndTimeSlot(Long resourceId, LocalDate bookingDate, String timeSlot);
    boolean existsByUserIdAndResourceIdAndBookingDate(Long userId, Long resourceId, LocalDate bookingDate);
    Page<Booking> findByUserId(Long userId, Pageable pageable);
    long countByStatus(Booking.BookingStatus status);
    long count();
}
