# Research & Decisions for AI Textbook

This document records the technology and architectural decisions for the Physical AI & Humanoid Robotics Textbook project.

## Core Technology Stack

- **Decision**: The project will be built using Docusaurus v3.
- **Rationale**: This was mandated by the project's technical requirements in the initial specification. Docusaurus is a modern static site generator that is well-suited for documentation projects, providing features like versioning, search, and theming out-of-the-box. It uses React for building custom components.
- **Alternatives Considered**: None, as the choice was pre-determined.

## Primary Language

- **Decision**: All code examples will be written in Python, using the ROS 2 framework.
- **Rationale**: Mandated by the project requirements. Python is the dominant language in the robotics and AI communities, making it the most logical choice for the target audience of engineering students.
- **Alternatives Considered**: None.

## Simulation Environments

- **Decision**: The project will use Gazebo for physics simulation and can use Unity for high-fidelity visualization. NVIDIA Isaac Sim will be used for its specific robotics simulation features.
- **Rationale**: These tools were specified in the project's core principles to align with industry standards.
- **Alternatives Considered**: None.

## Needs Clarification Resolutions

- No "NEEDS CLARIFICATION" markers were present in the initial technical context, as the technology stack was explicitly defined in the project specification. All choices are confirmed based on those requirements.
