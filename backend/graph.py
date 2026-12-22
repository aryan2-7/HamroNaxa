import os
import xml.etree.ElementTree as ET

here = os.path.dirname(os.path.abspath(__file__))
MAP_FILE = os.path.join(here, "..", "data", "raw", "ku_campus_1km_all.graphml")

# every tag in the file has this in front of it
ns = "{http://graphml.graphdrawing.org/xmlns}"


def load_graph(file=MAP_FILE):
    root = ET.parse(file).getroot()

    nodes = {}  # id -> (lat, lon)
    graph = {}  # id -> [(neighbor id, meters), ...]

    for n in root.iter(ns + "node"):
        id = n.get("id")
        for d in n:
            # d3 is lat and d4 is lon, its written at the top of the graphml
            if d.get("key") == "d3":
                lat = float(d.text)
            if d.get("key") == "d4":
                lon = float(d.text)
        nodes[id] = (lat, lon)
        graph[id] = []

    for e in root.iter(ns + "edge"):
        for d in e:
            if d.get("key") == "d14":  # length
                dist = float(d.text)
        # two way roads are already in the file twice so only add one side
        graph[e.get("source")].append((e.get("target"), dist))

    return nodes, graph


if __name__ == "__main__":
    nodes, graph = load_graph()
    print("nodes:", len(nodes))
    print("edges:", sum(len(x) for x in graph.values()))

    first = list(nodes)[0]
    print(first, nodes[first], graph[first])
