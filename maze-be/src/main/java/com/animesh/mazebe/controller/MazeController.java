package com.animesh.mazebe.controller;

import com.animesh.mazebe.entity.MazeInitializer;
import com.animesh.mazebe.entity.MazeResponse;
import com.animesh.mazebe.entity.TraveledPathRequest;
import com.animesh.mazebe.exception.MazeGenerationException;
import com.animesh.mazebe.exception.ShortestPathCalculationException;
import com.animesh.mazebe.service.MazeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedList;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/maze")
@Slf4j
public class MazeController {

    private final MazeService mazeService;

    @PostMapping("/generate")
    public ResponseEntity<?> generateMaze(@RequestBody MazeInitializer mazeInitializer){
        try {
            boolean[][] generatedMaze = mazeService.generateMaze(mazeInitializer);
            LinkedList<LinkedList<Integer>> shortestPath = mazeService.getShortestPath();

            return ResponseEntity.ok(new MazeResponse(generatedMaze, shortestPath));
        } catch (MazeGenerationException e) {
            log.error("Error generating maze", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        } catch (ShortestPathCalculationException e) {
            log.error("Error calculating shortest path", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        } catch (RuntimeException e) {
            log.error("Error", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @PostMapping("/stats")
    public ResponseEntity<?> getStats(@RequestBody TraveledPathRequest traveledPathRequest) {
        try {
            return ResponseEntity.ok(mazeService.getStats(traveledPathRequest));
        } catch (ShortestPathCalculationException e) {
            log.error("Error calculating shortest path", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        } catch (RuntimeException e) {
            log.error("Error", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }
}