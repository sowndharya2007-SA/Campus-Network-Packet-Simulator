from flask import Flask, render_template, jsonify, request
import networkx as nx

app = Flask(__name__)

# Create campus network
network = nx.Graph()

# Add network connections
network.add_edge("PC1", "SW1", weight=1)
network.add_edge("PC2", "SW1", weight=1)
network.add_edge("SW1", "R1", weight=2)
network.add_edge("R1", "R2", weight=3)
network.add_edge("R2", "SW2", weight=2)
network.add_edge("SW2", "PC3", weight=1)
network.add_edge("SW2", "PC4", weight=1)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/simulate", methods=["POST"])
def simulate():

    data = request.json

    source = data["source"]
    destination = data["destination"]

    # Find shortest path using Dijkstra
    path = nx.shortest_path(
        network,
        source,
        destination,
        weight="weight"
    )

    # Calculate path cost
    total_cost = nx.shortest_path_length(
        network,
        source,
        destination,
        weight="weight"
    )

    # Packet information
    packet_size = 1000  # bytes
    bandwidth = 1_000_000  # bits per second

    # Transmission delay
    transmission_delay = (packet_size * 8) / bandwidth

    # Propagation delay
    propagation_delay = 0.002

    # Processing delay per hop
    processing_delay = 0.001 * len(path)

    # Total delay
    total_delay = (
        transmission_delay
        + propagation_delay
        + processing_delay
    )

    return jsonify({
        "source": source,
        "destination": destination,
        "path": path,
        "hops": len(path) - 1,
        "cost": total_cost,
        "packet_size": packet_size,
        "transmission_delay": round(transmission_delay * 1000, 2),
        "propagation_delay": round(propagation_delay * 1000, 2),
        "processing_delay": round(processing_delay * 1000, 2),
        "total_delay": round(total_delay * 1000, 2),
        "status": "Packet Delivered"
    })


if __name__ == "__main__":
    app.run(debug=True)