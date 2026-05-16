package com.agora.backend.job;

import com.agora.backend.producer.Producer;
import jakarta.persistence.*;

@Entity
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String customerName;

    @Enumerated(EnumType.STRING)
    private JobStatus status = JobStatus.CREATED;

    @ManyToOne
    @JoinColumn(name = "producer_id")
    private Producer producer;

    public Job() {
    }

    public Job(String title, String description, String customerName, JobStatus status, Producer producer) {
        this.title = title;
        this.description = description;
        this.customerName = customerName;
        this.status = status;
        this.producer = producer;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getCustomerName() {
        return customerName;
    }

    public JobStatus getStatus() {
        return status;
    }

    public Producer getProducer() {
        return producer;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public void setStatus(JobStatus status) {
        this.status = status;
    }

    public void setProducer(Producer producer) {
        this.producer = producer;
    }
}