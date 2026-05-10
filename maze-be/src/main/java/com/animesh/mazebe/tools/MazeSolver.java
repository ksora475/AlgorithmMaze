package com.animesh.mazebe.tools;

import com.animesh.mazebe.entity.Cell;
import com.animesh.mazebe.entity.Maze;
import com.animesh.mazebe.exception.ShortestPathCalculationException;

import java.util.LinkedList;

public class MazeSolver {

    public static LinkedList<Cell> solveMazeBFS(Maze maze, Cell goalPosition, Cell startingPosition) {

        //Checking if starting and goal positions are accessible
        if (startingPosition.getICoordinate() < 0
                || startingPosition.getICoordinate() >= maze.getSize() * 2 - 1
                || startingPosition.getJCoordinate() < 0
                || startingPosition.getJCoordinate() >= maze.getSize() * 2 - 1) {
            throw new ShortestPathCalculationException("The starting position is not in the maze");
        }
        if (goalPosition.getICoordinate() < 0
                || goalPosition.getICoordinate() >= maze.getSize() * 2 - 1
                || goalPosition.getJCoordinate() < 0
                || goalPosition.getJCoordinate() >= maze.getSize() * 2 - 1) {
            throw new ShortestPathCalculationException("The goal position is not in the maze");
        }
        if (maze.getGrid()[startingPosition.getICoordinate()][startingPosition.getJCoordinate()]) {
            throw new ShortestPathCalculationException("The starting position is inaccessible");
        }
        if (maze.getGrid()[goalPosition.getICoordinate()][goalPosition.getJCoordinate()]) {
            throw new ShortestPathCalculationException("The goal position is inaccessible");
        }

        int width = maze.getSize() * 2 - 1;
        int height = maze.getSize() * 2 - 1;

        int[][] solvingMaze = new int[height][width];
        fillNewMaze(solvingMaze, maze.getGrid());
        goToGoalPosition(goalPosition, startingPosition, solvingMaze);

        return findPathToTheGoal(goalPosition, startingPosition, solvingMaze);
    }

    private static void fillNewMaze(int[][] solvingMaze, boolean[][] oldMaze){

        for (int i = 0; i < solvingMaze.length; i++){
            for (int j = 0; j < solvingMaze.length; j++){
                if(!oldMaze[i][j]){
                    solvingMaze[i][j] = 0;
                }else {
                    solvingMaze[i][j] = -1;
                }
            }
        }
    }

    private static void goToGoalPosition(Cell goalPosition, Cell startPosition, int[][] solvingMaze){
        LinkedList<Cell> queueOfLastCells = new LinkedList<>();

        solvingMaze[startPosition.getICoordinate()][startPosition.getJCoordinate()] = 1;
        queueOfLastCells.add(new Cell(startPosition));
        boolean reachedGoal = false;

        while (!reachedGoal){
            LinkedList<Cell> savedLastCells = new LinkedList<>(queueOfLastCells);
            for (Cell cell : savedLastCells){
                if(cell.equals(goalPosition)){
                    reachedGoal = true;
                    break;
                }
                //Up
                if (cell.getICoordinate() != 0 && solvingMaze[cell.getICoordinate() - 1][cell.getJCoordinate()] == 0) {
                    queueOfLastCells.add(new Cell(cell.getICoordinate() - 1, cell.getJCoordinate()));
                    solvingMaze[cell.getICoordinate() - 1][cell.getJCoordinate()] =
                            solvingMaze[cell.getICoordinate()][cell.getJCoordinate()] + 1;
                }
                //Right
                if (cell.getJCoordinate() != solvingMaze[0].length - 1 &&
                        solvingMaze[cell.getICoordinate()][cell.getJCoordinate() + 1] == 0) {
                    queueOfLastCells.add(new Cell(cell.getICoordinate(), cell.getJCoordinate() + 1));
                    solvingMaze[cell.getICoordinate()][cell.getJCoordinate() + 1] =
                            solvingMaze[cell.getICoordinate()][cell.getJCoordinate()] + 1;
                }
                //Down
                if (cell.getICoordinate() != solvingMaze.length - 1 &&
                        solvingMaze[cell.getICoordinate() + 1][cell.getJCoordinate()] == 0) {
                    queueOfLastCells.add(new Cell(cell.getICoordinate() + 1, cell.getJCoordinate()));
                    solvingMaze[cell.getICoordinate() + 1][cell.getJCoordinate()] =
                            solvingMaze[cell.getICoordinate()][cell.getJCoordinate()] + 1;
                }
                //Left
                if (cell.getJCoordinate() != 0 && solvingMaze[cell.getICoordinate()][cell.getJCoordinate() - 1] == 0) {
                    queueOfLastCells.add(new Cell(cell.getICoordinate(), cell.getJCoordinate() - 1));
                    solvingMaze[cell.getICoordinate()][cell.getJCoordinate() - 1] =
                            solvingMaze[cell.getICoordinate()][cell.getJCoordinate()] + 1;
                }
                queueOfLastCells.remove(cell);
            }
        }
    }

    private static int chooseWayToGo(int[][] solvingMaze, Cell currentCell){
        int lowest = solvingMaze[currentCell.getICoordinate()][currentCell.getJCoordinate()];
        int way = 0;

        //Check up
        if (currentCell.getICoordinate() != 0
                && solvingMaze[currentCell.getICoordinate() - 1][currentCell.getJCoordinate()] > 0
                && solvingMaze[currentCell.getICoordinate() - 1][currentCell.getJCoordinate()] < lowest) {
            lowest = solvingMaze[currentCell.getICoordinate() - 1][currentCell.getJCoordinate()];
            way = 1;
        }
        //Check right
        if (currentCell.getJCoordinate() != solvingMaze[0].length - 1
                && solvingMaze[currentCell.getICoordinate()][currentCell.getJCoordinate() + 1] > 0
                && solvingMaze[currentCell.getICoordinate()][currentCell.getJCoordinate() + 1] < lowest) {
            lowest = solvingMaze[currentCell.getICoordinate()][currentCell.getJCoordinate() + 1];
            way = 2;
        }
        //Check down
        if (currentCell.getICoordinate() != solvingMaze[0].length - 1
                && solvingMaze[currentCell.getICoordinate() + 1][currentCell.getJCoordinate()] > 0
                && solvingMaze[currentCell.getICoordinate() + 1][currentCell.getJCoordinate()] < lowest) {
            lowest = solvingMaze[currentCell.getICoordinate() + 1][currentCell.getJCoordinate()];
            way = 3;
        }
        //Check left
        if (currentCell.getJCoordinate() != 0
                && solvingMaze[currentCell.getICoordinate()][currentCell.getJCoordinate() - 1] > 0
                && solvingMaze[currentCell.getICoordinate()][currentCell.getJCoordinate() - 1] < lowest) {
            way = 4;
        }

        return way;
    }

    private static LinkedList<Cell> findPathToTheGoal(Cell goalPosition, Cell startingPosition, int[][] solvingMaze) {
        LinkedList<Cell> pathToTheGoal = new LinkedList<>();
        pathToTheGoal.addFirst(new Cell(goalPosition));

        while (!pathToTheGoal.getFirst().equals(startingPosition)) {
            Cell currentCell = pathToTheGoal.getFirst();

            if (currentCell.equals(startingPosition)) {
                break;
            }

            int way = chooseWayToGo(solvingMaze, currentCell);

            switch (way) {
                case 1 -> //Go up
                        pathToTheGoal.addFirst(new Cell(currentCell.getICoordinate() - 1,
                                currentCell.getJCoordinate()));
                case 2 -> //Go right
                        pathToTheGoal.addFirst(new Cell(currentCell.getICoordinate(),
                                currentCell.getJCoordinate() + 1));
                case 3 -> //Go down
                        pathToTheGoal.addFirst(new Cell(currentCell.getICoordinate() + 1,
                                currentCell.getJCoordinate()));
                case 4 -> //Go left
                        pathToTheGoal.addFirst(new Cell(currentCell.getICoordinate(),
                                currentCell.getJCoordinate() - 1));
            }

        }

        return pathToTheGoal;
    }
}
