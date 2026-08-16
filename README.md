# Campus Network Packet Switching and Routing Simulator

An interactive web-based simulator that demonstrates packet switching, packet forwarding, routing paths, network hops, transmission delay, propagation delay, processing delay, and packet delivery in a simulated campus network.

## Project Overview

The Campus Network Packet Switching and Routing Simulator is designed to visually demonstrate how a data packet travels from a source device to a destination device through switches and routers.

The simulator provides an interactive network topology where users can select the source and destination devices and observe the calculated routing path, packet movement, active network links, hop count, and network delay.

## Problem Statement

Understanding packet switching and routing concepts can be difficult when learning only through theoretical diagrams. Students may understand the definitions of routers, switches, hops, and delays but may not clearly visualize how a packet actually travels through a network.

This project provides an interactive simulation to demonstrate packet forwarding and routing in a simple campus network environment.

## Objectives

- Simulate packet transmission between network devices.
- Demonstrate packet switching and forwarding.
- Calculate a routing path between source and destination.
- Visualize the selected routing path.
- Animate packet movement between network devices.
- Calculate transmission, propagation, and processing delays.
- Display the total network delay.
- Show live packet forwarding status.
- Provide packet information during simulation.

## Network Topology

The simulator contains:

- PC1
- PC2
- PC3
- PC4
- SW1
- SW2
- R1
- R2

Example path:

PC1 → SW1 → R1 → R2 → SW2 → PC4

## Technologies Used

### Frontend

- HTML
- CSS
- JavaScript
- SVG

### Backend

- Python
- Flask

### Algorithms and Concepts

- Graph-based network representation
- Shortest path routing
- Dijkstra's algorithm
- Packet switching
- Packet forwarding
- Network delay calculation

## Main Features

### 1. Interactive Source and Destination Selection

Users can select any available source and destination device.

### 2. Routing Path Calculation

The simulator calculates the path between the selected devices using graph-based routing.

### 3. Route Visualization

The active routing path is highlighted on the network topology.

### 4. Packet Animation

A packet is visually animated from the source device through every intermediate network device until it reaches the destination.

### 5. Packet Information

The simulator displays:

- Packet ID
- Source
- Destination
- Packet size
- Bandwidth
- Current node
- Current hop
- Packet status

### 6. Live Simulation Status

The simulator displays real-time events such as:

- Packet creation
- Route calculation
- Packet forwarding
- Node-to-node transmission
- Packet delivery

### 7. Network Delay Calculation

The simulator calculates:

- Transmission delay
- Propagation delay
- Processing delay
- Total delay

## Delay Calculation

The total delay is calculated as:

Total Delay = Transmission Delay + Propagation Delay + Processing Delay

These values represent the time required for packet transmission, signal propagation, and processing at network devices.

## How the Simulator Works

```text
User selects Source and Destination
              ↓
        Packet Created
              ↓
       Routing Path Found
              ↓
       Route Highlighted
              ↓
      Packet Forwarding
              ↓
       Packet Moves Hop-by-Hop
              ↓
       Destination Reached
              ↓
       Packet Delivered