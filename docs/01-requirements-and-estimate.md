Functional Requirments:
Product CRUD operations for the product catalog, including adding new products, updating existing products, and deleting products.
Category Tree management for organizing products into categories and subcategories.
Varients management for products, allowing multiple variations of a product (e.g., size, color).
Image Upload and management for products, enabling users to upload and manage images associated with each product.
Search functionality to allow users to search for products based on various criteria such as name, category, and attributes.
Pagination and filtering to manage large product catalogs and improve user experience.
Login and authentication for users to access the product catalog and perform CRUD operations.
Roles and permissions management to control access to different functionalities based on user roles (e.g., admin, editor, viewer).

Non-Functional Requirements:
Availability and scalability to ensure the product catalog can handle a large number of users and products without performance degradation.
Performance/latency requirements to ensure that the system responds quickly to user actions and queries.
Security(EntraId, Https,No Secrets in code) 
Data Safety and privacy to protect sensitive user information and comply with relevant data protection regulations.

Back-of-Envelope Estimate:
50000 products, 100 categories, 10 variants per product, 5 images per product, 1000 concurrent users, 99.9% uptime, response time < 2 seconds for search queries.
Total DB Size: 50000 products * (average size of product data + images) = estimated total database size.
Total Image storage size(GB): 50000 products * 5 images * (average image size) = estimated total image storage size.
Peak Requests per second: 1000 concurrent users * (average number of requests per user per second) = estimated peak requests per second.
Architecture Decision: Moduler Monolithic architecture with separate modules for product management, category management, variant management, image management, search functionality, and user authentication and authorization. This will allow for easier maintenance and scalability of the system.
