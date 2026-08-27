package com.kadal.tokoonline.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class TrailingSlashFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                   HttpServletResponse response,
                                   FilterChain filterChain) throws ServletException, IOException {
        String uri = request.getRequestURI();
        if (uri.length() > 1 && uri.endsWith("/") && uri.startsWith("/api/")) {
            String cleaned = uri.substring(0, uri.length() - 1);
            String query = request.getQueryString();
            String location = (query != null) ? cleaned + "?" + query : cleaned;
            response.sendRedirect(location);
            return;
        }
        filterChain.doFilter(request, response);
    }
}
