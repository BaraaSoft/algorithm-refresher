package com.late2025.customdsa;


import java.util.*;

enum NodeType {
    FILE, DIR
}

class FileNode {
    public HashMap<String, FileNode> children;
    public NodeType type;
    public String content;

    public FileNode(NodeType nodeType) {
        this.type = nodeType;
        this.children = new HashMap<>();
    }

    public String toString() {
        return children.toString();
    }
}

class InMemoryFileSystem {

    private FileNode root;

    public InMemoryFileSystem() {
        this.root = new FileNode(NodeType.DIR);
    }

    public List<String> ls(String path) {
        FileNode curr = root;
        List<String> res = new ArrayList<>();

        List<String> paths = Arrays.asList(path.split("/"));
        if (paths.isEmpty())
            paths = Arrays.asList("/");
        else
            paths.set(0, "/");

        for (String p : paths) {

            if (curr.children.containsKey(p)) {
                curr = curr.children.get(p);
                if (p == paths.get(paths.size() - 1)) {
                    if (curr.type == NodeType.FILE) {
                        res.add(p);
                        return res;
                    } else {

                        for (Map.Entry<String, FileNode> entry : curr.children.entrySet()) {
                            res.add(entry.getKey());
                        }
                    }
                }
            }
        }
        Collections.sort(res);
        return res;
    }

    public void mkdir(String path) {
        List<String> pathList = Arrays.asList(path.split("/"));
        pathList.set(0, "/");

        FileNode curr = this.root;

        for (String p : pathList) {
            if (curr.children.containsKey(p)) {
                curr = curr.children.get(p);
            } else {
                FileNode newFileNode = new FileNode(NodeType.DIR);
                curr.children.put(p, newFileNode);
                curr = curr.children.get(p);
            }
        }

    }

    public void addContentToFile(String filePath, String content) {

        FileNode curr = this.root;

        List<String> pathList = Arrays.asList(filePath.split("/"));
        if (pathList.isEmpty())
            pathList = Arrays.asList("/");
        else
            pathList.set(0, "/");

        for (String p : pathList) {
            if ((!curr.children.containsKey(p)) && p != pathList.get(pathList.size() - 1)) {
                curr.children.put(p, new FileNode(NodeType.DIR));
            }

            if (curr.children.containsKey(p)) {
                curr = curr.children.get(p);
                if (curr.type == NodeType.FILE)
                    curr.content += content;

            } else {
                FileNode newNode = new FileNode(NodeType.FILE);
                newNode.content = content;
                curr.children.put(p, newNode);
                curr = curr.children.get(p);
            }

        }
    }

    public String readContentFromFile(String filePath) {
        FileNode curr = this.root;

        List<String> pathList = Arrays.asList(filePath.split("/"));
        if (pathList.isEmpty())
            pathList = Arrays.asList("/");
        else
            pathList.set(0, "/");

        for (String p : pathList) {
            if (curr.children.containsKey(p)) {
                curr = curr.children.get(p);
                if (p == pathList.get(pathList.size() - 1)) {
                    if (curr.type == NodeType.FILE)
                        return curr.content;
                }

            }
        }

        return "";
    }
}

/**
 * Your FileSystem object will be instantiated and called as such:
 * FileSystem obj = new FileSystem();
 * List<String> param_1 = obj.ls(path);
 * obj.mkdir(path);
 * obj.addContentToFile(filePath,content);
 * String param_4 = obj.readContentFromFile(filePath);
 */


class Main {

    public static void main(String[] args) {

        InMemoryFileSystem fs = new InMemoryFileSystem();
        fs.mkdir("/home/a");
        System.out.println(fs.ls("/"));

    }
}