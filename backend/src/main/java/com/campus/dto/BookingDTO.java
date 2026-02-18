package com.campus.dto;

import com.campus.entity.Booking;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingDTO {
    private Long id;
    
    @NotNull(message = "Resource ID is required")
    private Long resourceId;
    
    private Long userId;
    
    @NotNull(message = "Booking date is required")
    private LocalDate bookingDate;
    
    @NotNull(message = "Time slot is required")
    private String timeSlot;
    
    private Booking.BookingStatus status;
    private String userName;
    private String resourceName;
}
