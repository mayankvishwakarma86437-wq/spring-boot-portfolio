package com.mayank.portfolio_backend;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/portfolio")
public class PortfolioController {

    private final PortfolioRepository repository;

    @Value("${ADMIN_PASSWORD:mayank123}")
    private String adminPassword;

    public PortfolioController(PortfolioRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public ResponseEntity<String> getPortfolio() {
        return repository.findById(1L)
                .map(data -> ResponseEntity.ok()
                        .header("Content-Type", "application/json")
                        .body(data.getJsonContent()))
                .orElse(ResponseEntity.noContent().build());
    }

    @PostMapping("/verify")
    public ResponseEntity<Void> verifyPassword(@RequestHeader("X-Admin-Password") String password) {
        if (adminPassword.equals(password)) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    @PutMapping
    public ResponseEntity<String> savePortfolio(
            @RequestHeader("X-Admin-Password") String password,
            @RequestBody String updatedJson) {
        if (!adminPassword.equals(password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid password");
        }
        repository.save(new PortfolioData(1L, updatedJson));
        return ResponseEntity.ok("Saved");
    }
}
