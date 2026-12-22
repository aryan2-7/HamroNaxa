import heapq
from math import radians, sin, cos, asin, sqrt

from graph import load_graph


# straight line distance in meters (haversine formula)
def heuristic(a, b):
    lat1, lon1 = radians(a[0]), radians(a[1])
    lat2, lon2 = radians(b[0]), radians(b[1])
    x = sin((lat2 - lat1) / 2) ** 2 + cos(lat1) * cos(lat2) * sin((lon2 - lon1) / 2) ** 2
    return 2 * 6371009 * asin(sqrt(x))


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

    # go backwards from end to get the path
    path = []
    if end in done:
        cur = end
        while cur is not None:
            path.append(cur)
            cur = parent[cur]
        path.reverse()

    # frontend needs lat lon not ids
    return {
        "visited": [nodes[i] for i in visited],
        "path": [nodes[i] for i in path],
        "distance": g[end] if path else None,  # None = no path
    }


if __name__ == "__main__":
    nodes, graph = load_graph()
    # just two random nodes to test
    res = astar(nodes, graph, "296340448", "553319564")
    print("visited:", len(res["visited"]))
    print("path:", len(res["path"]))
    print("distance:", res["distance"])
