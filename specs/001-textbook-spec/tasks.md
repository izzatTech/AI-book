# Tasks: AI Textbook Structure and Content

**Input**: Design documents from `specs/001-textbook-spec/`
**Prerequisites**: plan.md, spec.md

## Phase 1: Setup (Shared Infrastructure)
**Purpose**: Initialize the Docusaurus project and repository structure.
- [x] T001 Initialize a new Docusaurus project using `npx create-docusaurus@latest ai-text-book classic`
- [x] T002 [P] Create the folder structure for all 13 chapters in the `docs/` directory (e.g., `docs/module1/chapter1.md`)
- [x] T003 [P] Configure the sidebar navigation in `docusaurus.config.js` to include all 5 modules and 13 chapters.
- [x] T004 [P] Create a basic `README.md` in the project root.
- [x] T005 [P] Setup GitHub repository and configure GitHub Pages deployment target in repository settings.

---

## Phase 2: Foundational (Blocking Prerequisites)
**Purpose**: For this content-focused project, the setup phase serves as the foundation. This phase is intentionally minimal.
- [x] T006 Verify that the initial Docusaurus site builds successfully with `yarn build`.

---

## Phase 3: User Story 1 - Foundational Knowledge (Priority: P1) 🎯 MVP
**Goal**: Create the content for Module 1 (Chapters 1 & 2).
**Independent Test**: The `chapter1.mdx` and `chapter2.mdx` files render correctly on the local Docusaurus server with all content, diagrams, and quizzes in place.

### Implementation for User Story 1

**Chapter 1: What is Physical AI and Embodied Intelligence**
- [x] T007 [P] [US1] Create the chapter file with frontmatter at `docs/module1/chapter1.mdx`
- [x] T008 [P] [US1] Write chapter introduction with a hook (300 words, mention Tesla Optimus) in `docs/module1/chapter1.mdx`
- [x] T009 [P] [US1] Write section defining Physical AI vs Digital AI (500 words with comparison table) in `docs/module1/chapter1.mdx`
- [x] T010 [P] [US1] Write section explaining embodied intelligence concept (400 words) in `docs/module1/chapter1.mdx`
- [x] T011 [P] [US1] Write section on humanoid robot applications (600 words) in `docs/module1/chapter1.mdx`
- [x] T012 [P] [US1] Write a brief overview of the course roadmap (300 words) in `docs/module1/chapter1.mdx`
- [x] T013 [P] [US1] Write the chapter summary (200 words) in `docs/module1/chapter1.mdx`
- [x] T014 [P] [US1] Create a mermaid diagram comparing Digital AI vs Physical AI in `docs/module1/chapter1.mdx`
- [x] T015 [P] [US1] Create a timeline diagram of robotics evolution in `docs/module1/chapter1.mdx`
- [x] T016 [P] [US1] Add a callout box for the definition of embodied intelligence in `docs/module1/chapter1.mdx`
- [x] T017 [P] [US1] Write 5 multiple-choice quiz questions for Chapter 1 in `docs/module1/chapter1.mdx`
- [x] T018 [P] [US1] Write 3 discussion prompts for Chapter 1 in `docs/module1/chapter1.mdx`
- [x] T019 [P] [US1] List 5 recommended reading resources for Chapter 1 in `docs/module1/chapter1.mdx`

**Chapter 2: Robotics Hardware - Sensors and Actuators**
- [x] T020 [P] [US1] Create the chapter file with frontmatter at `docs/module1/chapter2.mdx`
- [x] T021 [P] [US1] Write chapter introduction (300 words) for Chapter 2 in `docs/module1/chapter2.mdx`
- [x] T022 [P] [US1] Write content explaining different sensor types (e.g., LiDAR, IMU, Cameras) for Chapter 2 in `docs/module1/chapter2.mdx`
- [x] T023 [P] [US1] Write content explaining different actuator types (e.g., Servos, DC Motors) for Chapter 2 in `docs/module1/chapter2.mdx`
- [x] T024 [P] [US1] Create diagrams for sensor and actuator mechanisms in `docs/module1/chapter2.mdx`
- [x] T025 [P] [US1] Write summary, quiz, and resources for Chapter 2 in `docs/module1/chapter2.mdx`

---

## Phase 4: User Story 2 - ROS 2 Proficiency (Priority: P2)
**Goal**: Create the content for Module 2 (Chapters 3-5).
**Independent Test**: All code examples for chapters 3-5 run correctly, and the content renders on the local server.
- [x] T026 [P] [US2] Write content, examples, and assessments for Chapter 3 (ROS 2 Architecture) in `docs/module2/chapter3.mdx`
- [x] T027 [P] [US2] Write content, examples, and assessments for Chapter 4 (Building ROS 2 Packages) in `docs/module2/chapter4.mdx`
- [x] T028 [P] [US2] Write content, examples, and assessments for Chapter 5 (Robot Description with URDF) in `docs/module2/chapter5.mdx`

---

## Phase 5: User Story 3 - Simulation Skills (Priority: P3)
**Goal**: Create the content for Module 3 (Chapters 6-7).
- [x] T029 [P] [US3] Write content, examples, and assessments for Chapter 6 (Gazebo) in `docs/module3/chapter6.mdx`
- [x] T030 [P] [US3] Write content, examples, and assessments for Chapter 7 (Unity) in `docs/module3/chapter7.mdx`

---

## Phase 6: User Story 4 - Advanced Platform Experience (Priority: P4)
**Goal**: Create the content for Module 4 (Chapters 8-10).
- [x] T031 [P] [US4] Write content, examples, and assessments for Chapter 8 (NVIDIA Isaac Sim) in `docs/module4/chapter8.mdx`
- [x] T032 [P] [US4] Write content, examples, and assessments for Chapter 9 (Isaac ROS) in `docs/module4/chapter9.mdx`
- [x] T033 [P] [US4] Write content, examples, and assessments for Chapter 10 (Nav2) in `docs/module4/chapter10.mdx`

---

## Phase 7: User Story 5 - Humanoid Robotics Application (Priority: P5)
**Goal**: Create the content for Module 5 (Chapters 11-13).
- [x] T034 [P] [US5] Write content, examples, and assessments for Chapter 11 (Humanoid Kinematics) in `docs/module5/chapter11.mdx`
- [x] T035 [P] [US5] Write content, examples, and assessments for Chapter 12 (Manipulation) in `docs/module5/chapter12.mdx`
- [x] T036 [P] [US5] Write content, examples, and assessments for Chapter 13 (Conversational Robotics) in `docs/module5/chapter13.mdx`

---

## Phase 8: Polish & Cross-Cutting Concerns
**Purpose**: Final quality assurance, visual asset creation, and deployment.
- [x] T037 [P] Create architecture diagrams for all 5 modules and add to the respective module index pages.
- [x] T038 [P] Create flowcharts and infographics for key concepts and add to `static/img/`.
- [x] T039 Test all code examples across all 13 chapters.
- [x] T040 Proofread the entire textbook for grammar and clarity.
- [x] T041 Check all internal links and cross-references.
- [x] T042 Verify mobile responsiveness of the final site.
- [x] T043 Create GitHub Actions workflow for auto-deployment in `.github/workflows/deploy.yml`.
- [x] T044 Deploy the final site to GitHub Pages.

## Dependencies & Execution Order
- **Phase 1 (Setup)** must be completed before any other phase.
- **Phase 2 (Foundational)** is a single checkpoint after setup.
- **Phases 3-7 (User Stories)** can be worked on in parallel by different authors after Phase 2 is complete. The priority order is US1 -> US2 -> US3 -> US4 -> US5.
- **Phase 8 (Polish)** begins after all content creation (Phases 3-7) is complete.
