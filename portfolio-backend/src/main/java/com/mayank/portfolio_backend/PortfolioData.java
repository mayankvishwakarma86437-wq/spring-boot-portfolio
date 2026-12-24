package com.mayank.portfolio_backend;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class PortfolioData {

    @Id
    private Long id = 1L;

    @Column(columnDefinition = "TEXT")
    private String jsonContent;

    public PortfolioData() {}

    public PortfolioData(Long id, String jsonContent) {
        this.id = id;
        this.jsonContent = jsonContent;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getJsonContent() { return jsonContent; }
    public void setJsonContent(String jsonContent) { this.jsonContent = jsonContent; }
}
