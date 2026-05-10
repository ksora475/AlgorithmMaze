package com.animesh.mazebe.service;

import com.animesh.mazebe.entity.Cell;
import com.animesh.mazebe.entity.Maze;
import com.animesh.mazebe.entity.MazeInitializer;
import com.animesh.mazebe.entity.TraveledPathRequest;
import com.animesh.mazebe.exception.MazeGenerationException;
import com.animesh.mazebe.exception.ShortestPathCalculationException;
import com.animesh.mazebe.exception.StatsCalculationException;
import com.animesh.mazebe.tools.MazeGenerator;
import com.animesh.mazebe.tools.MazeSolver;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.LinkedList;

@Service
@RequiredArgsConstructor
public class MazeService {

    private final Maze maze;

    public boolean[][] generateMaze(MazeInitializer mazeInitializer){
        try {
            maze.setGrid(MazeGenerator.generateMaze(mazeInitializer));
            maze.setSize(mazeInitializer.getSize());
            return maze.getGrid();
        } catch (Exception e){
            throw new MazeGenerationException("Error generating Maze!", e);
        }
    }

    public LinkedList<LinkedList<Integer>> getShortestPath(){
        try {
            LinkedList<Cell> solvedLinkedListOfCells = MazeSolver.solveMazeBFS(
                    maze,
                    new Cell(0, 0),
                    new Cell(maze.getSize() * 2 - 2, maze.getSize() * 2 - 2)
            );
            LinkedList<LinkedList<Integer>> solvedLinkedListOfLinkedLists = new LinkedList<>();

            for (Cell cell : solvedLinkedListOfCells){
                LinkedList<Integer> solvedLinkedList = new LinkedList<>();
                solvedLinkedList.add(cell.getICoordinate());
                solvedLinkedList.add(cell.getJCoordinate());
                solvedLinkedListOfLinkedLists.add(solvedLinkedList);
            }
            return solvedLinkedListOfLinkedLists;
        }catch (Exception e){
            throw new ShortestPathCalculationException("Error calculating shortest path", e);
        }
    }

    public Double getStats(TraveledPathRequest traveledPathRequest){
        try {
            int traveledPathLength = traveledPathRequest.getVisitedCells().size();
            int shortestPathLength = getShortestPath().size();

            return (double) (traveledPathLength/shortestPathLength * 100);
        }catch (Exception e){
            throw new StatsCalculationException("Error calculating Stats!", e);
        }
    }
}
