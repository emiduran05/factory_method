package com.worldcup.model;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Sticker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String playerName;
    private String country;
    private String position;
    private String image;
    private String extra;
    private String team;

    public Sticker() {
    }

    public Sticker(Long id, String playerName, String country,
                   String position, String image,
                   String extra, String team) {

        this.id = id;
        this.playerName = playerName;
        this.country = country;
        this.position = position;
        this.image = image;
        this.extra = extra;
        this.team = team;
    }

    public Long getId() {
        return id;
    }

    public String getPlayerName() {
        return playerName;
    }

    public String getCountry() {
        return country;
    }

    public String getPosition() {
        return position;
    }

    public String getImage() {
        return image;
    }

    public String getExtra() {
        return extra;
    }

    public String getTeam() {
        return team;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setPlayerName(String playerName) {
        this.playerName = playerName;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public void setExtra(String extra) {
        this.extra = extra;
    }

    public void setTeam(String team) {
        this.team = team;
    }
}