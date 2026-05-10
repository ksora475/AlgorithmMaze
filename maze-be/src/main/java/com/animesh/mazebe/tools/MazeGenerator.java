package com.animesh.mazebe.tools;

import com.animesh.mazebe.entity.Cell;
import com.animesh.mazebe.entity.MazeInitializer;
import com.animesh.mazebe.exception.MazeGenerationException;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedList;
import java.util.Random;

public class MazeGenerator {

    public static boolean[][] generateMaze(MazeInitializer mazeInitializer){

        if (mazeInitializer.getSize() < 1){
            throw new MazeGenerationException("Size of the Maze must be Positive!");
        }

        if (mazeInitializer.getDifficulty() < 1 || mazeInitializer.getDifficulty() > 10){
            throw new MazeGenerationException("Difficulty of the Maze should be between 1 to 10");
        }

        int width = mazeInitializer.getSize() * 2 - 1;
        int height = mazeInitializer.getSize() * 2 - 1;

        int numberOfCircles = (11 - mazeInitializer.getDifficulty()) * (mazeInitializer.getDifficulty() / 4);
        boolean[][] maze = new boolean[height][width];

        for (boolean[] booleans : maze) {
            Arrays.fill(booleans, true);
        }

        createTypicalMaze(maze);
        createCirclesInMaze(numberOfCircles, width, height, maze);

        return maze;
    }

    private static void createCirclesInMaze(int countOfCircles, int width, int height, boolean[][] maze){

        int alreadyErased = 0;
        Random randomGenerator = new Random();

        while (alreadyErased < countOfCircles){
            int randomICoordinate, randomJCoordinate;
            boolean isEvenRow = randomGenerator.nextBoolean();
            if (isEvenRow){
                randomICoordinate = randomGenerator.nextInt((height + 1)/ 2) * 2;
                randomJCoordinate = (randomGenerator.nextInt((width - 1)/ 2) * 2) + 1;
            }
            else{
                randomICoordinate = (randomGenerator.nextInt((height - 1)/ 2) * 2) + 1;
                randomJCoordinate = randomGenerator.nextInt((width + 1)/ 2) * 2;
            }

            if (maze[randomICoordinate][randomJCoordinate]){
                maze[randomICoordinate][randomJCoordinate] = false;
                alreadyErased++;
            }
        }
    }

    private static void createTypicalMaze(boolean[][] maze){

        LinkedList<Cell> visitedCells = new LinkedList<>();
        Random randomGenerator = new Random();
        visitedCells.addFirst(new Cell(0, 0));
        maze[0][0] = false;
        boolean canLastMove = true;

        while (!visitedCells.isEmpty()){

            Cell currentCell;
            if (canLastMove){
                currentCell = visitedCells.getFirst();
            }else {
                currentCell = visitedCells.get(randomGenerator.nextInt(visitedCells.size()));
            }

            ArrayList<Integer> possibleWays = getPossibleWays(currentCell, maze);

            if(!possibleWays.isEmpty()){
                int ways = possibleWays.get(randomGenerator.nextInt(possibleWays.size()));

                switch (ways){
                    case 1 -> { //Go up
                        maze[currentCell.getICoordinate() - 1][currentCell.getJCoordinate()] = false;
                        maze[currentCell.getICoordinate() - 2][currentCell.getJCoordinate()] = false;
                        visitedCells.addFirst(new Cell(currentCell.getICoordinate() - 2,
                                currentCell.getJCoordinate()));
                    }
                    case 2 -> { //Go right
                        maze[currentCell.getICoordinate()][currentCell.getJCoordinate() + 1] = false;
                        maze[currentCell.getICoordinate()][currentCell.getJCoordinate() + 2] = false;
                        visitedCells.addFirst(new Cell(currentCell.getICoordinate(),
                                currentCell.getJCoordinate() + 2));
                    }
                    case 3 -> { //Go down
                        maze[currentCell.getICoordinate() + 1][currentCell.getJCoordinate()] = false;
                        maze[currentCell.getICoordinate() + 2][currentCell.getJCoordinate()] = false;
                        visitedCells.addFirst(new Cell(currentCell.getICoordinate() + 2,
                                currentCell.getJCoordinate()));
                    }
                    case 4 -> { //Go left
                        maze[currentCell.getICoordinate()][currentCell.getJCoordinate() - 1] = false;
                        maze[currentCell.getICoordinate()][currentCell.getJCoordinate() - 2] = false;
                        visitedCells.addFirst(new Cell(currentCell.getICoordinate(),
                                currentCell.getJCoordinate() - 2));
                    }
                }

                canLastMove = true;
            }else {
                visitedCells.remove(currentCell);
                canLastMove = false;
            }
        }
    }

    private static ArrayList<Integer> getPossibleWays(Cell currentCell, boolean[][] maze){

        ArrayList<Integer> possibleWays = new ArrayList<>();

        //Up
        if (currentCell.getICoordinate() != 0 &&
                maze[currentCell.getICoordinate() - 2][currentCell.getJCoordinate()]){
            possibleWays.add(1);
        }
        //Right
        if (currentCell.getJCoordinate() != (maze[0].length - 1) &&
                maze[currentCell.getICoordinate()][currentCell.getJCoordinate() + 2]){
            possibleWays.add(2);
        }
        //Down
        if (currentCell.getICoordinate() != (maze.length - 1) &&
                maze[currentCell.getICoordinate() + 2][currentCell.getJCoordinate()]){
            possibleWays.add(3);
        }
        //Left
        if (currentCell.getJCoordinate() != 0 &&
                maze[currentCell.getICoordinate()][currentCell.getJCoordinate() - 2]){
            possibleWays.add(4);
        }

        return possibleWays;
    }
}