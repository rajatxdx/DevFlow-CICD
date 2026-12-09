

\# DevFlow – CI/CD Pipeline using Git



A practical Continuous Integration and Continuous Deployment project built using Git, GitHub Actions, Node.js and GitHub Pages.



\## Live Project



\- \*\*Live Website:\*\* https://rajatxdx.github.io/DevFlow-CICD/

\- \*\*GitHub Repository:\*\* https://github.com/rajatxdx/DevFlow-CICD

\- \*\*GitHub Actions:\*\* https://github.com/rajatxdx/DevFlow-CICD/actions



\## Project Overview



DevFlow demonstrates how software development workflows can be automated using a CI/CD pipeline.



Whenever code is pushed to the main branch, GitHub Actions automatically validates the website and executes automated tests. A separate workflow deploys the website to GitHub Pages.



\## Technologies Used



\- Git – Version control

\- GitHub – Repository hosting

\- GitHub Actions – CI/CD automation

\- Node.js – Test execution environment

\- HTML – Website structure

\- CSS – Website styling

\- JavaScript – Website functionality

\- GitHub Pages – Free website hosting



\## Project Requirements



\### 1. Setup Git Repository

\- Created a Git repository.

\- Connected the local project to GitHub.

\- Used commits and pushes to track changes.



\### 2. Configure CI/CD Pipeline

\- Created automated GitHub Actions workflows.

\- Configured workflows to run on pushes to the main branch.

\- Automated testing and deployment.



\### 3. Integrate Automated Testing

\- Implemented automated tests using Node.js built-in test runner.

\- Created 7 test cases.

\- Validates HTML, CSS, JavaScript and dashboard functionality.

\- Uses a Node.js version matrix: 20, 22 and 24.



\### 4. Implement Deployment Process

\- Configured GitHub Pages deployment.

\- Website files are uploaded as a Pages artifact.

\- GitHub Actions deploys the artifact automatically.

\- Live website is accessible through GitHub Pages.



\### 5. Monitor Pipeline Performance

\- GitHub Actions provides workflow execution logs.

\- Displays successful and failed pipeline runs.

\- Shows job execution duration.

\- Provides automated test results and job summaries.



\### 6. Optimize Pipeline Efficiency

\- Implemented concurrency control.

\- Cancels outdated CI runs when newer runs are triggered on the same reference.

\- Uses automated workflows to reduce manual testing and deployment effort.



\### 7. Tools Used

\- Git

\- GitHub

\- GitHub Actions

\- Node.js

\- GitHub Pages



\## Pipeline Architecture



Developer → Git Commit → GitHub Repository → GitHub Actions → File Validation → Automated Testing → Deployment → Live Website



\## How to Run Locally



1\. Clone the repository:



&#x20;  `git clone https://github.com/rajatxdx/DevFlow-CICD.git`



2\. Open the project folder:



&#x20;  `cd DevFlow-CICD`



3\. Run automated tests:



&#x20;  `npm test`



\## Project Structure



```text

DevFlow-CICD/

│

├── .github/

│   └── workflows/

│       ├── ci.yml

│       └── static.yml

│

├── index.html

├── style.css

├── script.js

├── package.json

├── test.js

└── README.md

```



\## Conclusion



DevFlow demonstrates the practical implementation of a CI/CD pipeline using Git and GitHub Actions. It automates validation, testing and deployment, reducing manual effort and improving the software delivery process.



\---



\*\*Project:\*\* CI/CD Pipeline using Git  

\*\*Programme:\*\* Cloud Fundamentals and DevOps



