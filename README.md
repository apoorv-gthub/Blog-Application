<h1 align="center">📝 Blog Application</h1>

<p align="center">
  A simple blog app to create, edit and delete posts, built with Java and Spring Boot.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java">
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot">
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
</p>

---

## 📸 Screenshots

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home page" width="90%">
</p>

<p align="center">
  <img src="docs/screenshots/create-post.png" alt="Create post" width="44%">
  &nbsp;
  <img src="docs/screenshots/edit-post.png" alt="Edit post" width="44%">
</p>

## ✨ Features

- ✍️ Create posts with a title, content and author
- 📰 View all posts on the home page
- ✏️ Edit existing posts with a pre-filled form
- 🗑️ Delete posts
- 📱 Clean, responsive layout

## 🛠️ Tech Stack

- **Backend:** Java, Spring Boot, Spring Data JPA
- **Database:** MySQL
- **Frontend:** HTML, CSS, JavaScript
- **Build tool:** Maven

## 🚀 Run Locally

```bash
git clone https://github.com/apoorv-gthub/Blog-Application.git
cd Blog-Application
```

Create a MySQL database and set your credentials in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/blog_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

Start the app:

```bash
mvn spring-boot:run
```

Open `http://localhost:8080`.

---

<p align="center">Built by <a href="https://github.com/apoorv-gthub">Apoorv Lambe</a></p>
