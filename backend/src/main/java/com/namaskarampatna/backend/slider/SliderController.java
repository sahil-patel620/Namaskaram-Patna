package com.namaskarampatna.backend.slider;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sliders")
@CrossOrigin(origins = "*")
public class SliderController {

    @Autowired
    private SliderRepository sliderRepository;

    @GetMapping
    public List<Slider> getAllSliders() {
        return sliderRepository.findAll();
    }

    @PostMapping
    public Slider createSlider(@RequestBody Slider slider) {
        return sliderRepository.save(slider);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Slider> updateSlider(@PathVariable Long id, @RequestBody Slider sliderDetails) {
        return sliderRepository.findById(id)
                .map(slider -> {
                    slider.setTitle(sliderDetails.getTitle());
                    slider.setDescription(sliderDetails.getDescription());
                    slider.setImage(sliderDetails.getImage());
                    return ResponseEntity.ok(sliderRepository.save(slider));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteSlider(@PathVariable Long id) {
        return sliderRepository.findById(id)
                .map(slider -> {
                    sliderRepository.delete(slider);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
