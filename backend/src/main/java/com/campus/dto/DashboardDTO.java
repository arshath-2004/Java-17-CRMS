package com.campus.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DashboardDTO {
    private Long totalUsers;
    private Long totalResources;
    private Long totalBookings;
    private Long pendingBookings;
}
