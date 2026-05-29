package com.worldcup.controller;

import com.worldcup.model.Sticker;
import com.worldcup.service.StickerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
public class StickerController {

    @Autowired
    private StickerService service;

    @QueryMapping
    public List<Sticker> allStickers() {
        return service.getAll();
    }

    @QueryMapping
    public List<Sticker> stickersByCountry(@Argument String country) {
        return service.getByCountry(country);
    }
}