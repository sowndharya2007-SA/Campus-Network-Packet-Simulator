let animationRunning = false;


async function simulatePacket() {

    if (animationRunning) {
        return;
    }

    const source = document.getElementById("source").value;
    const destination = document.getElementById("destination").value;
    clearStatus();

updatePacketInfo(
    source,
    destination,
    "Creating packet...",
    0,
    0
);

addStatus("Packet P001 created");

    if (source === destination) {
        alert("Source and destination cannot be the same.");
        return;
    }

    resetNetwork();

    animationRunning = true;

    const button = document.querySelector("button");

    button.disabled = true;
    button.textContent = "Sending...";

    try {

        // Send source and destination to Flask
        const response = await fetch("/simulate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                source: source,
                destination: destination
            })

        });

        const data = await response.json();
        addStatus(
    "Routing path calculated: " +
    data.path.join(" → ")
);

updatePacketInfo(
    source,
    destination,
    source,
    0,
    data.hops
);


        // Display simulation results

        document.getElementById("path").textContent =
            data.path.join(" → ");

        document.getElementById("hops").textContent =
            data.hops;

        document.getElementById("transmission").textContent =
            data.transmission_delay + " ms";

        document.getElementById("propagation").textContent =
            data.propagation_delay + " ms";

        document.getElementById("processing").textContent =
            data.processing_delay + " ms";

        document.getElementById("total").textContent =
            data.total_delay + " ms";


        // Highlight source and destination

        highlightNode(source, "source-node");

        highlightNode(destination, "destination-node");


        // Highlight the calculated route

        highlightRoute(data.path);


        // Show transmission message

        document.getElementById("status").textContent =
            "Packet is being transmitted...";
            addStatus("Packet forwarding started");


        // Move packet through the route

        await animatePacket(data.path);


        // Final result

        document.getElementById("status").textContent =
    "✓ Packet Delivered";

addStatus(
    "Packet P001 successfully delivered",
    "status-success"
);

    }

    catch (error) {

        console.error(error);

        document.getElementById("status").textContent =
            "✗ Simulation Error";

    }


    animationRunning = false;

    button.disabled = false;
    button.textContent = "Send Packet";
}



function highlightNode(nodeName, className) {

    const node = document.querySelector(
        "." + nodeName.toLowerCase()
    );

    if (node) {
        node.classList.add(className);
    }

}



function highlightRoute(path) {

    const lines =
        document.querySelectorAll(".connections line");


    lines.forEach(line => {

        const from = line.dataset.from;
        const to = line.dataset.to;


        for (let i = 0; i < path.length - 1; i++) {

            const current = path[i];
            const next = path[i + 1];


            const matchingEdge =
                (from === current && to === next) ||
                (from === next && to === current);


            if (matchingEdge) {

                line.classList.add("active-route");

            }

        }

    });

}



async function animatePacket(path) {

    async function animatePacket(path) {

    const packet =
        document.getElementById("packet");

    packet.classList.add("visible");

    const totalHops = path.length - 1;


    for (let i = 0; i < path.length - 1; i++) {

        const currentNode =
            getNode(path[i]);

        const nextNode =
            getNode(path[i + 1]);


        if (!currentNode || !nextNode) {
            continue;
        }


        updatePacketInfo(
            path[0],
            path[path.length - 1],
            path[i],
            i,
            totalHops
        );


        addStatus(
            "Packet forwarded from " +
            path[i] +
            " to " +
            path[i + 1]
        );


        await movePacket(
            packet,
            currentNode,
            nextNode
        );

    }


    updatePacketInfo(
        path[0],
        path[path.length - 1],
        path[path.length - 1],
        totalHops,
        totalHops
    );


    addStatus(
        "Packet reached destination",
        "status-success"
    );


    await new Promise(resolve => {
        setTimeout(resolve, 500);
    });


    packet.classList.remove("visible");
}


    // Move through every node

    for (let i = 0; i < path.length - 1; i++) {

        const currentNode =
            getNode(path[i]);

        const nextNode =
            getNode(path[i + 1]);


        if (!currentNode || !nextNode) {
            continue;
        }


        await movePacket(
            packet,
            currentNode,
            nextNode
        );

    }


    // Wait after reaching destination

    await new Promise(resolve => {
        setTimeout(resolve, 500);
    });


    // Hide packet

    packet.classList.remove("visible");

}



function getNode(nodeName) {

    return document.querySelector(
        "." + nodeName.toLowerCase()
    );

}



function movePacket(
    packet,
    startNode,
    endNode
) {

    return new Promise(resolve => {

        const network =
            document.querySelector(".network");

        const networkRect =
            network.getBoundingClientRect();


        const startRect =
            startNode.getBoundingClientRect();

        const endRect =
            endNode.getBoundingClientRect();


        // Starting position

        const startX =
            startRect.left +
            startRect.width / 2 -
            networkRect.left;

        const startY =
            startRect.top +
            startRect.height / 2 -
            networkRect.top;


        // Destination position

        const endX =
            endRect.left +
            endRect.width / 2 -
            networkRect.left;

        const endY =
            endRect.top +
            endRect.height / 2 -
            networkRect.top;


        // Put packet at starting node

        packet.style.left =
            startX + "px";

        packet.style.top =
            startY + "px";


        // Force browser to register position

        packet.offsetHeight;


        // Animation

        packet.style.transition =
            "left 0.8s linear, top 0.8s linear";


        packet.style.left =
            endX + "px";

        packet.style.top =
            endY + "px";


        setTimeout(resolve, 850);

    });

}



function resetNetwork() {

    // Remove highlighted links

    document
        .querySelectorAll(".connections line")
        .forEach(line => {

            line.classList.remove(
                "active-route"
            );

        });


    // Remove highlighted nodes

    document
        .querySelectorAll(".node")
        .forEach(node => {

            node.classList.remove(
                "source-node"
            );

            node.classList.remove(
                "destination-node"
            );

        });


    // Hide packet

    const packet =
        document.getElementById("packet");

    if (packet) {

        packet.classList.remove(
            "visible"
        );

    }

}
function updatePacketInfo(source, destination, currentNode, currentHop, totalHops) {

    document.getElementById("packet-source").textContent =
        source;

    document.getElementById("packet-destination").textContent =
        destination;

    document.getElementById("current-node").textContent =
        currentNode;

    document.getElementById("current-hop").textContent =
        currentHop + " / " + totalHops;
}


function addStatus(message, type = "") {

    const statusLog =
        document.getElementById("status-log");

    const item =
        document.createElement("div");

    item.className =
        "status-item " + type;

    item.textContent =
        "● " + message;

    statusLog.appendChild(item);

    statusLog.scrollTop =
        statusLog.scrollHeight;
}


function clearStatus() {

    document.getElementById("status-log").innerHTML = "";

}