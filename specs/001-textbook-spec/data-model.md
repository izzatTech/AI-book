# Data Model: Textbook Content

This document defines the content structure for the Physical AI & Humanoid Robotics Textbook.

## Entity: Chapter

Represents a single lesson in the textbook.

- **Fields**:
  - `title` (String): The title of the chapter (e.g., "What is Physical AI and Embodied Intelligence").
  - `path` (String): The filesystem path to the chapter's Markdown file.
  - `module` (Module): The parent module this chapter belongs to.
  - `learning_objectives` (List<String>): A list of 3-5 key takeaways.
  - `introduction` (String): A 500-word overview.
  - `core_concepts` (String): The main 2000-3000 word body of the chapter.
  - `code_examples` (List<CodeExample>): A list of code snippets.
  - `lab_exercise` (String): Instructions for a hands-on lab.
  - `summary` (String): A concluding summary.
  - `quiz` (List<QuizQuestion>): A list of 5-10 quiz questions.
  - `resources` (List<String>): A list of URLs for further reading.

## Entity: Module

Represents a logical grouping of chapters.

- **Fields**:
  - `title` (String): The title of the module (e.g., "ROS 2 Fundamentals").
  - `chapters` (List<Chapter>): The list of chapters within the module.

## Entity: Textbook

The root entity representing the entire book.

- **Fields**:
  - `title` (String): "Physical AI & Humanoid Robotics Textbook".
  - `modules` (List<Module>): The list of all modules in the book.

## Relationships

- A `Textbook` has many `Modules`.
- A `Module` has many `Chapters`.
- The relationship is a simple hierarchy. Data is stored as Markdown files on the filesystem, not in a database. The structure will be represented by the folder organization within the Docusaurus project.
