package com.project.config;

import com.project.entity.Admin;
import com.project.repository.AdminRepository;
import jakarta.servlet.http.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.config.annotation.*;

@Configuration
public class AdminGuard implements WebMvcConfigurer, HandlerInterceptor {
    private final AdminRepository repo;
    private final com.project.repository.AuditRepository audit;
    private final Map<String, Long> sessions = new ConcurrentHashMap<>();

    public AdminGuard(AdminRepository repo, com.project.repository.AuditRepository audit) {
        this.repo = repo;
        this.audit = audit;
    }

    @Override
    public void afterCompletion(HttpServletRequest req, HttpServletResponse res, Object handler, Exception ex) {
        if (req.getAttribute("admin") instanceof Admin a && !"GET".equals(req.getMethod()) && ex == null && res.getStatus() < 300) {
            var log = new com.project.entity.Audit();
            log.admin = a.getAdminId();
            log.action = req.getMethod() + " " + req.getRequestURI();
            log.at = java.time.Instant.now().toString();
            audit.save(log);
        }
    }

    public String open(Admin admin) {
        String token = UUID.randomUUID().toString();
        sessions.put(token, admin.getId());
        return token;
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(this).addPathPatterns("/api/admin/**").excludePathPatterns("/api/admin/login");
    }

    @Override
    public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) {
        if ("OPTIONS".equals(req.getMethod())) return true;
        String header = Objects.toString(req.getHeader("Authorization"), "");
        Long id = sessions.get(header.replace("Bearer ", ""));
        Admin admin = id == null ? null : repo.findById(id).orElse(null);
        if (admin == null || !admin.isEnabled()) {
            res.setStatus(401);
            return false;
        }
        req.setAttribute("admin", admin);
        return true;
    }
}
