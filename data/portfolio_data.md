# Abhishek Ganeshe - Portfolio Data

This document serves as a comprehensive data source for generating a professional portfolio for Abhishek Ganeshe. It includes personal details, professional summary, technical skills, work experience, education, and detailed project information, compiled from his resume and our interactions focusing on backend development.

## 1. Personal Information

*   **Full Name:** Abhishek Ganeshe
*   **Professional Title:** Backend Engineer | Node.js | PostgreSQL | AWS
*   **Location:** Indore, India
*   **Phone Number:** +91 9302082006
*   **Email Address:** abhishekganeshe33@gmail.com
*   **LinkedIn Profile:** [abhishek-ganeshe](https://www.linkedin.com/in/abhishek-ganeshe/)
*   **GitHub Profile:** [RishiGaneshe](https://github.com/RishiGaneshe)

---

## 2. Professional Summary

**Core Identity:** A dedicated and performance-oriented Backend Developer with a strong foundation in building secure, scalable, and modular REST APIs. 

**Key Strengths (Based on Experience & Resume):**
*   **Backend Architecture:** Proven ability to design and implement robust backend architectures using Node.js, Express.js, and PostgreSQL.
*   **Performance & Scalability:** Skilled in utilizing Redis for caching (session management, token blacklisting, high-frequency data), and optimizing database queries using indexing and pagination across both SQL (PostgreSQL) and NoSQL (MongoDB) databases.
*   **Real-time Systems:** Experienced in integrating WebSockets (Socket.IO) for real-time features like order tracking and status updates.
*   **Security & Reliability:** Strong focus on application security, implementing JWT authentication, Role-Based Access Control (RBAC), and idempotency. Enforces patterns like the Transactional Outbox Pattern and audit logging for reliable event processing.
*   **DevOps & Deployment:** Proficient in containerizing applications with Docker and managing deployments on AWS (EC2, S3, Lambda, SES) using Nginx and CI/CD pipelines.
*   **Integrations:** Hands-on experience integrating third-party services, notably payment gateways (Razorpay, Stripe) with webhook handling, and communication APIs (SendGrid, AWS SES, WhatsApp Cloud API).

---

## 3. Technical Skills Inventory

### Languages & Frameworks
*   JavaScript (Advanced)
*   Node.js (Advanced)
*   Express.js (Advanced)
*   Python (Intermediate)
*   RESTful API Design
*   WebSockets / Socket.IO

### Databases & Caching
*   PostgreSQL (Strong proficiency, including transactions, indexing, row-level locking)
*   Sequelize ORM
*   MongoDB
*   MySQL
*   Redis (Caching, Pub/Sub, Session Management)
*   Pinecone (Vector Database for AI/RAG)

### Cloud, DevOps & Infrastructure
*   Amazon Web Services (AWS): EC2, S3, Lambda, SES
*   Docker & Containerization
*   Nginx (Reverse Proxy, Load Balancing)
*   CI/CD Pipelines (GitHub Actions)
*   Linux Server Administration

### Security, Patterns & Integrations
*   Authentication & Authorization (JWT, RBAC)
*   SSL/TLS Configuration
*   API Security Best Practices
*   Payment Gateways (Razorpay, Stripe) & Webhook processing
*   Transactional Outbox Pattern
*   AI Integrations (Ollama, local LLMs, Vector Embeddings)

---

## 4. Work Experience

### Backend Developer @ HR Vista Soft Solutions Private Limited
**Location:** Bhopal, Madhya Pradesh | **Duration:** 05/2026 – Present | **Website:** [hrvista.co.in](https://hrvista.co.in/)

*   **Role & Impact:** Serving as a core backend developer responsible for the production environment of a Human Resource Management System (HRMS).
*   **Key Contributions:**
    *   Developed and currently maintain production-grade REST APIs for over 5 HRMS modules using the Node.js, Express.js, PostgreSQL, and Sequelize ORM stack.
    *   Architected and built 5 critical core modules from scratch, which include complex logic for Authentication, RBAC, Employee Management, Attendance Management, and overall Administrative Operations.
    *   Led the containerization effort for backend services using Docker, ensuring consistency across environments.
    *   Managed and orchestrated production deployments across a 3-layer architecture involving AWS, Nginx as a reverse proxy, and automated CI/CD pipelines.

### Node.js Backend Intern @ Compunic Pvt. Ltd.
**Location:** Indore, Madhya Pradesh | **Duration:** 06/2025 – 03/2026 | **Website:** [compunic.co.in](https://compunic.co.in/)

*   **Role & Impact:** Started as an intern focusing on database optimization and performance enhancements for backend systems.
*   **Key Contributions:**
    *   Conducted deep schema optimizations across two different database paradigms: MongoDB (NoSQL) and PostgreSQL (SQL).
    *   Significantly improved query performance by implementing strategic indexing, efficient pagination, and overall query optimization techniques.
    *   Introduced and implemented Redis caching mechanisms across 3 major use cases, drastically reducing database load. These included session management, secure token blacklisting (for logout functionality), and serving high-frequency access data.

---

## 5. Key Projects

### 1. Business-Agnostic E-Commerce Backend
*   **Tech Stack:** Node.js, Express.js, PostgreSQL, Sequelize, Redis, Docker, AWS (S3, SES).
*   **Description:** A highly modular and scalable backend system designed to serve as the foundation for any e-commerce application.
*   **Technical Highlights:**
    *   Engineered a comprehensive product catalog, inventory tracker, shopping cart, and order management system leveraging robust PostgreSQL transactions to ensure data integrity.
    *   Secured the API suite using JWT and RBAC, while utilizing Redis for caching and implementing idempotency keys to guarantee reliable API execution (preventing duplicate processing).
    *   Successfully integrated the Razorpay payment gateway, creating secure webhook endpoints for asynchronous payment processing and reliable transaction state handling.
    *   Integrated AWS SES for sending reliable transactional emails and AWS S3 for secure file/object storage.
    *   Designed the system with high reliability in mind by enforcing the Transactional Outbox Pattern coupled with detailed audit logging for fail-safe event processing.

### 2. MealEx – Food Service App
*   **Live Link:** [mealex.in](https://mealex.in)
*   **Tech Stack:** Node.js, Express.js, PostgreSQL, Sequelize, Redis, Socket.IO, Razorpay, AWS (EC2, S3, SES), Docker, Nginx.
*   **Description:** A complete real-time food ordering and token management backend powering a live service application.
*   **Technical Highlights:**
    *   Built the core backend infrastructure utilizing Node.js and PostgreSQL.
    *   Implemented Socket.IO to enable real-time, bi-directional communication for order creation, instantaneous cancellation, and live status updates to the client.
    *   Solved complex concurrency issues related to order processing by leveraging advanced PostgreSQL features including explicit transactions, row-level locking, indexing, and strict database constraints.
    *   Integrated Razorpay for seamless checkout experiences.
    *   Handled the end-to-end deployment of the services on AWS EC2 instances, utilizing Docker for containerization, Nginx for routing/SSL termination, and automated the workflow via CI/CD.

### 3. DocMind – Retrieval-Augmented Generation (RAG) System
*   **Live Link:** [rag.docmind.codewithrishi.fun](https://rag.docmind.codewithrishi.fun/)
*   **Tech Stack:** Node.js, Ollama, nomic-embed-text, Pinecone.
*   **Description:** An innovative AI-powered backend system that allows users to query information directly from uploaded documents using RAG techniques.
*   **Technical Highlights:**
    *   Constructed a specialized backend capable of handling Retrieval-Augmented Generation workflows.
    *   Developed complex data pipelines for parsing PDF documents, extracting raw text, and implementing overlapping document chunking strategies to prepare context-rich data for AI models.
    *   Utilized local LLM tooling (Ollama with the `nomic-embed-text` model) to generate 768-dimensional vector embeddings from the chunked text.
    *   Integrated Pinecone vector database to store these embeddings and perform lightning-fast, cosine-similarity-based semantic searches to retrieve relevant document context for user queries.

---

## 6. Education

*   **Bachelor of Technology**
    *   **Institution:** Institute of Engineering and Science, IPS Academy
    *   **Location:** Indore, Madhya Pradesh
    *   **Duration:** 08/2021 – 05/2025
    *   **Performance:** CGPA 7.6 / 10

*   **Class 12th (CBSE)**
    *   **Institution:** Jawahar Navodaya Vidyalaya, Prabhat Pattan
    *   **Location:** Betul, Madhya Pradesh
    *   **Duration:** 04/2019 – 05/2020
    *   **Performance:** 87.2% / 100%

---
*Note for AI Generator: Utilize this comprehensive data to structure a portfolio website or document. Highlight the progression from intern to production-level backend developer, emphasizing skills in architecture, deployment (AWS/Docker), real-time systems, and database management.*
