<h1 align="center">Task 2 - BookMark link vault</h1>

<p>My application is called URL Archive. The task is about testing ability to build a complete, functional web application using React with TypeScript, handling data persistence and responsive design, while maintaining good code quality and UX principles.</p>

<p align="center">
  <a href="https://task-2-react-ts-links-vault.vercel.app/"><strong>View the live site</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

---

<p align="center">
  <a href="https://www.youtube.com/watch?v=yEhk3ujX8sE">
     <img src="https://img.shields.io/badge/Watch_Tutorial-FF0000?style=flat-square&logo=youtube&logoColor=white" alt="YouTube" />
    OnlineITtuts Tutorials
  </a>
</p>

---

## Screenshot 
<p align="center">
  <img src="./src/assets/linksvault.png" alt="links vault" width="700">
</p>

## System Features

### CRUD Operations

| Operation | Description |
|-----------|-------------|
| **Create** | Store links with Title, URL, Description, and Tags |
| **Read** | Visual layouts to scan saved links |
| **Update** | Seamlessly update link fields dynamically |
| **Delete** | Instantly remove outdated links |

### Feedback and Validation

- Notifications when a link is saved, updated or deleted
- URL checking, with `https://` added when missing
- A confirmation before deleting

### Multi-Field Global Search Engine

Filters content based on:
- Customized Tags
- Destination URLs
- Item Descriptions
- Document Titles

### Native Responsive Design

Supports all standard breakpoints:
- **320px/480px** - Mobile devices
- **768px** - Tablets
- **1024px** - Laptops
- **1200px** - Desktops

## File Structure
- Main.tsx  
- App.tsx - LinkVaultApp
- LinkVaultApp.tsx - manages the saved links, searching, editing, deleting and storage.
- RecordingMethods.tsx - Displays the popup form for adding or editing links
- Table.tsx - Displays the links in a table, shown as cards on phones
- Button.tsx - A reusable button whose text, appearance and action can change through props.
- Index.css - styles the overall application
- Table.module.css - Provides styles scoped to table component.

## Tech Stack
- React 
- TypeScript
- CSS
- Vite
- LocalStorage

### Steps to Run locally

```bash
# Clone the repository
git clone https://github.com/NeeloByron/Task-2-ReactTS-Links-Vault.git
```

```bash
# Navigate to the project directory
cd Task-2-ReactTS-Links-Vault
```

```bash
# Install dependency
npm install
```

```bash
# Run locally
npm run dev
```
