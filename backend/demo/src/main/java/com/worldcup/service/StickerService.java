package com.worldcup.service;

import com.worldcup.model.Sticker;
import com.worldcup.repository.StickerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StickerService {

    @Autowired
    private StickerRepository repository;

    public List<Sticker> getAll() {
        return repository.findAll();
    }

    public List<Sticker> getByCountry(String country) {
        return repository.findByCountry(country);
    }
}