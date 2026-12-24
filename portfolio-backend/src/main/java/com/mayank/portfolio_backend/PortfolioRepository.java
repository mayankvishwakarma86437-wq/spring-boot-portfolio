package com.mayank.portfolio_backend;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PortfolioRepository extends JpaRepository<PortfolioData, Long> {
}
