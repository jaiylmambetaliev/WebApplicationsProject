package com.agora.backend.job;

import com.agora.backend.producer.Producer;
import com.agora.backend.producer.ProducerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:5173")
public class JobController {

    private final JobRepository jobRepository;
    private final ProducerRepository producerRepository;

    public JobController(JobRepository jobRepository, ProducerRepository producerRepository) {
        this.jobRepository = jobRepository;
        this.producerRepository = producerRepository;
    }

    @GetMapping
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    @GetMapping("/{id}")
    public Job getJobById(@PathVariable Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
    }

    @GetMapping("/producer/{producerId}")
    public List<Job> getJobsByProducer(@PathVariable Long producerId) {
        return jobRepository.findByProducerId(producerId);
    }

    @PostMapping
    public Job createJob(@RequestBody JobRequest request) {
        Producer producer = producerRepository.findById(request.producerId())
                .orElseThrow(() -> new RuntimeException("Producer not found"));

        Job job = new Job();
        job.setTitle(request.title());
        job.setDescription(request.description());
        job.setCustomerName(request.customerName());
        job.setStatus(JobStatus.CREATED);
        job.setProducer(producer);

        return jobRepository.save(job);
    }

    @PutMapping("/{id}")
    public Job updateJob(@PathVariable Long id, @RequestBody JobRequest request) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        Producer producer = producerRepository.findById(request.producerId())
                .orElseThrow(() -> new RuntimeException("Producer not found"));

        job.setTitle(request.title());
        job.setDescription(request.description());
        job.setCustomerName(request.customerName());
        job.setProducer(producer);

        return jobRepository.save(job);
    }

    @PatchMapping("/{id}/status")
    public Job updateJobStatus(@PathVariable Long id, @RequestBody JobStatusRequest request) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        job.setStatus(request.status());
        return jobRepository.save(job);
    }

    @DeleteMapping("/{id}")
    public void deleteJob(@PathVariable Long id) {
        jobRepository.deleteById(id);
    }

    public record JobRequest(
            String title,
            String description,
            String customerName,
            Long producerId
    ) {
    }

    public record JobStatusRequest(JobStatus status) {
    }
}