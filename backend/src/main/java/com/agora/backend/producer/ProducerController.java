package com.agora.backend.producer;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/producers")
@CrossOrigin(origins = "http://localhost:5173")
public class ProducerController {

    private final ProducerRepository producerRepository;

    public ProducerController(ProducerRepository producerRepository) {
        this.producerRepository = producerRepository;
    }

    @GetMapping
    public List<Producer> getAllProducers() {
        return producerRepository.findAll();
    }

    @GetMapping("/available")
    public List<Producer> getAvailableProducers() {
        return producerRepository.findByStatus(ProducerStatus.AVAILABLE);
    }

    @GetMapping("/{id}")
    public Producer getProducerById(@PathVariable Long id) {
        return producerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producer not found"));
    }

    @PostMapping
    public Producer createProducer(@RequestBody Producer producer) {
        return producerRepository.save(producer);
    }

    @PutMapping("/{id}")
    public Producer updateProducer(@PathVariable Long id, @RequestBody Producer updatedProducer) {
        Producer producer = producerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producer not found"));

        producer.setName(updatedProducer.getName());
        producer.setServiceType(updatedProducer.getServiceType());
        producer.setDescription(updatedProducer.getDescription());
        producer.setStatus(updatedProducer.getStatus());

        return producerRepository.save(producer);
    }

    @PatchMapping("/{id}/status")
    public Producer updateProducerStatus(@PathVariable Long id, @RequestBody ProducerStatusRequest request) {
        Producer producer = producerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producer not found"));

        producer.setStatus(request.status());
        return producerRepository.save(producer);
    }

    @DeleteMapping("/{id}")
    public void deleteProducer(@PathVariable Long id) {
        producerRepository.deleteById(id);
    }

    public record ProducerStatusRequest(ProducerStatus status) {
    }
}