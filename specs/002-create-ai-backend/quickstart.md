# Quickstart: Create AI Backend

**Date**: 2025-12-17
**Relevant Plan**: [plan.md](./plan.md)

## Objective

This guide provides the essential commands to create the backend project structure, install dependencies, and run the server.

## Steps

1.  **Create the Backend Directory**
    ```bash
    mkdir backend
    cd backend
    ```

2.  **Initialize Python Project**
    This command creates the `pyproject.toml` file.
    ```bash
    uv init
    ```

3.  **Create and Activate Virtual Environment**
    This creates a local `.venv` directory for dependencies.
    ```bash
    # Create the virtual environment
    uv venv

    # Activate the environment
    # Windows (PowerShell/CMD)
    .venv\Scripts\activate
    # macOS/Linux (Bash/Zsh)
    source .venv/bin/activate
    ```

4.  **Install Dependencies**
    This will add the packages to your `pyproject.toml` and install them into the active virtual environment.
    ```bash
    uv add openai-agents fastapi uvicorn
    ```

5.  **Create Empty Source Files**
    Create the two main files for the application. They should be empty.
    ```bash
    # For Windows
    New-Item main.py -ItemType File
    New-Item my_config.py -ItemType File

    # For macOS/Linux
    touch main.py
    touch my_config.py
    ```

6.  **Run the Server**
    This command starts the development server, which will watch for changes in `main.py`.
    ```bash
    uvicorn main:app --reload
    ```
    Since `main.py` is empty, this command is expected to fail initially with an `AttributeError` because `app` is not defined. This is expected behavior for the scaffolding phase. The server will run successfully once the FastAPI `app` object is defined in `main.py`.
