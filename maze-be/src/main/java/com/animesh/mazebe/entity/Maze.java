package com.animesh.mazebe.entity;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Component;

import static com.animesh.mazebe.tools.MazeGenerator.generateMaze;

@Data
@NoArgsConstructor
@Component
public class Maze {

    private boolean[][] grid;

    private int size;

    public Maze(MazeInitializer mazeInitializer){
        this.grid = generateMaze(mazeInitializer);
        this.size = mazeInitializer.getSize();
    }

}
