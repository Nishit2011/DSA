/*
 * In-Memory File System (prefix search)
 *
 * Problem: Implement createDir(path), createFile(path, name) and findFiles(path, prefix), returning full paths of files under path (any depth) whose names start with prefix, sorted.
 * Example: createDir('/abc/f/d'); createFile('/abc/f/d', 'dsa.yaml'); findFiles('/abc', 'ds')  ->  ['/abc/f/d/dsa.yaml']
 *
 * Pattern: Core Data Structures (Medium)
 * Trick:   Tree of nodes {dirs: Map, files: Set}. Walk the path segments to a node (create on the way for createDir). Find = DFS collecting files that startWith(prefix).
 * Time:    createDir/createFile O(depth); findFiles O(size of subtree)
 * Space:   O(total nodes)
 */

class FileSystem {
  constructor() { this.root = { dirs: new Map(), files: new Set() }; }
  parts(path) { return path.split('/').filter(Boolean); }
  walk(path, create) {
    let node = this.root;
    for (const p of this.parts(path)) {
      if (!node.dirs.has(p)) {
        if (!create) return null;
        node.dirs.set(p, { dirs: new Map(), files: new Set() });
      }
      node = node.dirs.get(p);
    }
    return node;
  }
  createDir(path) { this.walk(path, true); }
  createFile(path, name) { this.walk(path, true).files.add(name); }
  findFiles(path, prefix) {
    const start = this.walk(path, false);
    if (!start) return [];
    const out = [];
    const base = '/' + this.parts(path).join('/');
    (function dfs(node, at) {
      for (const f of node.files) if (f.startsWith(prefix)) out.push((at === '/' ? '' : at) + '/' + f);
      for (const [name, child] of node.dirs) dfs(child, (at === '/' ? '' : at) + '/' + name);
    })(start, base);
    return out.sort();
  }
}

// Examples
console.log((() => { const fs = new FileSystem(); fs.createDir('/abc/f/d/x'); fs.createFile('/abc/f/d/x', 'dsa.yaml'); fs.createFile('/abc/f/d/x', 'google.yaml'); fs.createFile('/abc', 'dsl.txt'); return fs.findFiles('/abc', 'ds') })()); // ["/abc/dsl.txt","/abc/f/d/x/dsa.yaml"]  — find 'ds' under /abc
console.log((() => { const fs = new FileSystem(); fs.createFile('/a/b', 'x.js'); return [fs.findFiles('/', 'x'), fs.findFiles('/missing', 'x'), fs.findFiles('/a', 'y')] })()); // [["/a/b/x.js"],[],[]]  — root search, missing path, no match
