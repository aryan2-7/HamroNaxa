import heapq
from math import sqrt

from graph import load_graph


# straight line distance in meters, just pythagoras
def heuristic(a, b):
    y = (a[0] - b[0]) * 111195  # 1 degree of lat in meters
    x = (a[1] - b[1]) * 98524  # lon is a bit smaller in nepal
    return sqrt(x * x + y * y)


# map click gives lat lon but astar needs a node id
def nearest_node(nodes, lat, lon):
    best = None
    best_dist = float("inf")
    for id in nodes:
        d = heuristic((lat, lon), nodes[id])
        if d < best_dist:
            best_dist = d
            best = id
    return best


def astar(nodes, graph, start, end):
    pq = [(0, start)]
    g = {start: 0}  # distance from start
    parent = {start: None}
    visited = []  # in order, for the animation
    done = set()

    while pq:
        cur = heapq.heappop(pq)[1]
        if cur in done:
            continue
        done.add(cur)
        visited.append(cur)

        if cur == end:
            break

        for nb, dist in graph[cur]:
            new = g[cur] + dist
            if nb not in g or new < g[nb]:
                g[nb] = new
                parent[nb] = cur
                heapq.heappush(pq, (new + heuristic(nodes[nb], nodes[end]), nb))

    # go back from end to get the path
    path = []
    if end in done:
        cur = end
        while cur is not None:
            path.append(cur)
            cur = parent[cur]
        path.reverse()

    # lat lon for frontend
    return {
        "visited": [nodes[i] for i in visited],
        "path": [nodes[i] for i in path],
        "distance": g[end] if path else None,  # None = no path
    }


if __name__ == "__main__":
    nodes, graph = load_graph()
    # test
    res = astar(nodes, graph, "296340448", "553319564")
    print("visited:", len(res["visited"]))
    print("path:", len(res["path"]))
    print("distance:", res["distance"])
