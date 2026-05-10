package com.animesh.mazebe.exception;

public class StatsCalculationException extends RuntimeException{

    public StatsCalculationException (String message, Exception e){
        super(message);
    }
}
