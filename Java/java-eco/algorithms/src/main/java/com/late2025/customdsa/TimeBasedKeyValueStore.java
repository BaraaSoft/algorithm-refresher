package com.late2025.customdsa;

import java.util.HashMap;
import java.util.TreeMap;

public class TimeBasedKeyValueStore {
    private HashMap<String, TreeMap<Integer,String>> store;

    public TimeBasedKeyValueStore() {
        this.store = new HashMap<>();
    }

    public void set(String key, String value, int timestamp) {
        TreeMap<Integer,String> treeMap = this.store.getOrDefault(key, new TreeMap<>());
        treeMap.put(timestamp, value);
        this.store.put(key, treeMap);
    }

    public String get(String key, int timestamp) {
        TreeMap<Integer,String> treeMap = this.store.getOrDefault(key, new TreeMap<>());
        Integer timestampKey = treeMap.floorKey(timestamp);
        if(timestampKey == null) return "";
        return treeMap.getOrDefault(timestampKey, "");

    }
}
