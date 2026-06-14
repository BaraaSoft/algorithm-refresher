package com.late2025.customdsa;

import java.util.*;

public class SnapshotArray {
    private Integer length;
    private HashMap<Integer, TreeMap<Integer,Integer>> store;
    private Integer snapId = 0;

    public SnapshotArray(int length) {
        this.length = length;
        this.store = new HashMap<>();

    }

    public void set(int index, int value) {
        TreeMap<Integer,Integer> treeMap = this.store.getOrDefault(index, new TreeMap<>());
        treeMap.put(snapId, value);
        this.store.put(index, treeMap);

    }

    public int snap() {
        Integer snapId = this.snapId;
        this.snapId++;
        return snapId;

    }

    public int get(int index, int snapshotId) {
        TreeMap<Integer,Integer> treeMap = this.store.getOrDefault(index, new TreeMap<>() );

        Integer key = treeMap.floorKey(snapshotId);
        if(key == null)return 0;

        return treeMap.getOrDefault(key,0);

    }


}
