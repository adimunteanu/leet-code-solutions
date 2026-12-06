function getConnectedComponentsMatrix(adjMatrix) { 
  const n = adjMatrix.length;
  const groups = new Array(n).fill(-1);
  const visited = new Array(n).fill(false);
  let currentGroup = 1;

  function dfs(node) {
    visited[node] = true;
    groups[node] = currentGroup;

    for (let neighbour = 0; neighbour < n; neighbour++) {
      if (adjMatrix[node][neighbour] === 1 && !visited[neighbour]) {
        dfs(neighbour);
      }
    }
  }
  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      dfs(i);
      currentGroup++;
    }
  }
  console.log(groups)

  const connectedMatrix = new Array(n).fill(0).map(() => new Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (groups[i] == groups[j]) {
        connectedMatrix[i][j] = 1;
      }
    }
  }

  console.log(connectedMatrix);

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (groups[i] == groups[j]) {
        connectedMatrix[i][j] = 1;
      }
    }
  }

  return connectedMatrix;
}

const adjMatrix = [
  [0, 1, 0],
  [1, 0, 0],
  [0, 0, 0]
];

console.table(getConnectedComponentsMatrix(adjMatrix));
