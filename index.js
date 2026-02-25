class Graph {
  constructor(isDirected = false) {
    this.adjList = {};
    this.isDirected = isDirected;
  }

  addVertex(vertex) {
    if (!this.adjList[vertex]) {
      this.adjList[vertex] = [];
    }
  }

  addEdge(u, v) {
    this.addVertex(u);
    this.addVertex(v);

    this.adjList[u].push(v);

    if (!this.isDirected) {
      this.adjList[v].push(u);
    }
  }

  removeEdge(u, v) {
    this.adjList[u] = this.adjList[u].filter(n => n !== v);

    if (!this.isDirected) {
      this.adjList[v] = this.adjList[v].filter(n => n !== u);
    }
  }

  hasEdge(u, v) {
    return this.adjList[u].includes(v);
  }

  printGraph() {
    for (let vertex in this.adjList) {
      console.log(vertex + " -> " + this.adjList[vertex].join(", "));
    }
  }

  dfs(start) {
    let visited = {};

    const dfsHelper = (vertex) => {
      visited[vertex] = true;
      console.log(vertex);

      for (let neighbor of this.adjList[vertex]) {
        if (!visited[neighbor]) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(start);
  }

  bfs(start) {
    let visited = {};
    let queue = [];

    visited[start] = true;
    queue.push(start);

    while (queue.length > 0) {
      let vertex = queue.shift();
      console.log(vertex);

      for (let neighbor of this.adjList[vertex]) {
        if (!visited[neighbor]) {
          visited[neighbor] = true;
          queue.push(neighbor);
        }
      }
    }
  }

  const graph = new Graph(false);

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");

graph.printGraph();

graph.dfs("A");
graph.bfs("A");
}
