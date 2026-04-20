package com.hospital.hospital.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.hospital.hospital.entity.Appointment;
import com.hospital.hospital.repository.AppointmentRepository;

@RestController
@CrossOrigin
@RequestMapping("/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentRepository repo;

    // 👉 Book Appointment
    @PostMapping
    public Appointment addAppointment(@RequestBody Appointment a) {
        return repo.save(a);
    }

    // 👉 Get All Appointments
    @GetMapping
    public List<Appointment> getAllAppointments() {
        return repo.findAll();
    }
}
