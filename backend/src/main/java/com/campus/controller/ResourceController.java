package com.campus.controller;

import com.campus.dto.ApiResponse;
import com.campus.dto.ResourceDTO;
import com.campus.service.ResourceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/resources")
@RequiredArgsConstructor
public class ResourceController {
    
    private final ResourceService resourceService;
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ResourceDTO>> createResource(@Valid @RequestBody ResourceDTO dto) {
        ResourceDTO resource = resourceService.createResource(dto);
        return ResponseEntity.ok(ApiResponse.success("Resource created successfully", resource));
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<Page<ResourceDTO>>> getAllResources(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<ResourceDTO> resources = resourceService.getAllResources(pageable);
        return ResponseEntity.ok(ApiResponse.success("Resources retrieved successfully", resources));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ResourceDTO>> getResourceById(@PathVariable Long id) {
        ResourceDTO resource = resourceService.getResourceById(id);
        return ResponseEntity.ok(ApiResponse.success("Resource retrieved successfully", resource));
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ResourceDTO>> updateResource(
            @PathVariable Long id,
            @Valid @RequestBody ResourceDTO dto) {
        ResourceDTO resource = resourceService.updateResource(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Resource updated successfully", resource));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteResource(@PathVariable Long id) {
        resourceService.deleteResource(id);
        return ResponseEntity.ok(ApiResponse.success("Resource deleted successfully", null));
    }
}
