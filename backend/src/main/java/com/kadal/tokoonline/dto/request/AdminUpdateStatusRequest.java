package com.kadal.tokoonline.dto.request;

import jakarta.validation.constraints.NotBlank;

public record AdminUpdateStatusRequest(
        @NotBlank String status
) {}
