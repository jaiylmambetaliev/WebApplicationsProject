package com.agora.backend.producer;

import jakarta.persistence.*;

@Entity
public class Producer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String serviceType;
    private String description;

    @Enumerated(EnumType.STRING)
    private ProducerStatus status = ProducerStatus.NOT_AVAILABLE;

    public Producer() {
    }

    public Producer(String name, String serviceType, String description, ProducerStatus status) {
        this.name = name;
        this.serviceType = serviceType;
        this.description = description;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getServiceType() {
        return serviceType;
    }

    public String getDescription() {
        return description;
    }

    public ProducerStatus getStatus() {
        return status;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setServiceType(String serviceType) {
        this.serviceType = serviceType;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setStatus(ProducerStatus status) {
        this.status = status;
    }
}