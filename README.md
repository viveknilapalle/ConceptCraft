# ConceptCraft 🎨

### Learn concepts. Craft experiences.

ConceptCraft is a collection of frontend projects that transform technical subjects into interactive and easy-to-explore educational websites.

The idea is to combine two things: strengthening my understanding of technical topics and improving my frontend development skills by building complete, subject-focused web experiences.

🌐 **Live website:** [https://viveknilapalle.github.io/ConceptCraft/](https://viveknilapalle.github.io/ConceptCraft/)

---

## 🚀 Explore the Projects

| Project | Description | Status | Live Website |
|---|---|---|---|
| **SQL Atlas** | An interactive SQL learning dashboard covering fundamentals, queries, joins, aggregation, subqueries, database design, advanced SQL, and interview practice. | Available | [Open SQL Atlas](https://viveknilapalle.github.io/ConceptCraft/SQL-atlas/) |
| **Python Atlas** | A subject-focused resource for Python programming concepts, examples, and revision. | Available | [open Python atlas ](https://viveknilapalle.github.io/ConceptCraft/python-atlas/) |
| **MS Atlas** | A visual engineering notebook covering microservices architecture, messaging, reliability, security, and platform delivery. | Available | [Open MS Atlas](https://viveknilapalle.github.io/ConceptCraft/Microservices/) |
| **DBMS Atlas** | A learning resource for database management concepts, data models, normalization, and transactions. | Planned | Coming soon |
| **Statistics Atlas** | An interactive resource for statistics, probability, distributions, and data analysis. | Planned | Coming soon |
| **Machine Learning Atlas** | A learning resource for machine learning concepts, algorithms, and model evaluation. | Planned | Coming soon |

*The collection will grow as new subjects and frontend projects are developed.*

## 🎯 Project Goals

- Transform technical concepts into structured educational websites.
- Practise frontend development through complete projects.
- Create clean, responsive, and accessible user interfaces.
- Make technical topics easier to navigate, understand, and revise.
- Experiment with different layouts, visual styles, and interactions.
- Explore frontend technologies progressively through practical implementation.

## 🛠️ Technologies

The technologies used may vary between projects. The collection focuses on:

- HTML5
- CSS3
- JavaScript
- React
- Responsive Web Design
- DOM Manipulation
- UI Design and Accessibility

Projects may use plain HTML, CSS, and JavaScript or frontend frameworks where appropriate. The websites are intended to be frontend-only; backend services and database integrations are not required for the current projects.

## 📁 Repository Structure

```text
ConceptCraft/
│
├── index.html                  # ConceptCraft project gallery
├── README.md                   # Repository overview
│
├── SQL-atlas/
│   ├── index.html              # SQL Atlas website
│   └── README.md               # SQL Atlas documentation
│
├── python-atlas/
│   └── ...
│
├── DBMS-atlas/
│   └── ...
│
├── Statistics-atlas/
│   └── ...
│
└── Machine-Learning-atlas/
    └── ...
```

The root `index.html` is the landing page for the collection. Each subject project lives in its own folder and has its own `index.html`, allowing it to be opened through a separate URL. MS Atlas lives in `Microservices/` and includes its own project guide.

The currently published project folders are `SQL-atlas/`, `python-atlas/`, and `Microservices/`. The remaining atlas entries in the project list are planned.

## 🌐 Deployment

ConceptCraft is hosted using **GitHub Pages**.

- **Main collection:** [https://viveknilapalle.github.io/ConceptCraft/](https://viveknilapalle.github.io/ConceptCraft/)
- **SQL Atlas:** [https://viveknilapalle.github.io/ConceptCraft/SQL-atlas/](https://viveknilapalle.github.io/ConceptCraft/SQL-atlas/)
- **Python Atlas:** [https://viveknilapalle.github.io/ConceptCraft/python-atlas/](https://viveknilapalle.github.io/ConceptCraft/python-atlas/)
- **MS Atlas:** [https://viveknilapalle.github.io/ConceptCraft/Microservices/](https://viveknilapalle.github.io/ConceptCraft/Microservices/)

### GitHub Pages configuration

The repository is configured to publish from:

- **Branch:** `main`
- **Folder:** `/ (root)`

To publish a new subject project:

1. Create a folder for the project in the repository root.
2. Add that project's `index.html` and supporting CSS, JavaScript, and assets.
3. Add a project-specific `README.md`.
4. Add a link to the project in the root `index.html` and update the project list in this README.
5. Push the changes to the publishing branch and wait for GitHub Pages to finish deploying.

With the Pages source set to the `main` branch and repository root as listed above, pushing a commit to `main` publishes the updated static site, including MS Atlas at `/Microservices/`.

Each project can then be accessed at:

```text
https://viveknilapalle.github.io/ConceptCraft/<project-folder>/
```

Use the exact folder-name capitalization in links because GitHub Pages paths are case-sensitive.

## 💡 The Idea Behind ConceptCraft

Learning becomes more meaningful when concepts are not only studied but also built, visualized, and presented.

ConceptCraft is my space to experiment, create, and connect frontend development with the technical subjects I learn. Every project is an opportunity to understand something better while building something useful along the way.

---

**Built with curiosity, creativity, and code.** 💻

