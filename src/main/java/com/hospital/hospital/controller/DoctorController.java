package com.hospital.hospital.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.hospital.hospital.entity.Doctor;
import com.hospital.hospital.repository.DoctorRepository;

@RestController
@CrossOrigin
@RequestMapping("/doctors")
public class DoctorController {

    @Autowired
    private DoctorRepository repo;

    // 👉 Add Doctor
    @PostMapping
    public Doctor addDoctor(@RequestBody Doctor d) {
        return repo.save(d);
    }

    // 👉 Get All Doctors
    @GetMapping
    public List<Doctor> getAllDoctors() {
        return repo.findAll();
    }
}
