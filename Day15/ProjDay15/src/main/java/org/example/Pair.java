package org.example;

import java.util.List;

public class Pair <K, V>{
    private K name;
    private V score;

    public Pair(K name, V score) {
        this.name = name;
        this.score = score;
    }

    public V getScore() {
        return score;
    }

    public void setScore(V score) {
        this.score = score;
    }

    public K getName() {
        return name;
    }

    public void setName(K name) {
        this.name = name;
    }

}
