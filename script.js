
// ==================================
// BLOGSPACE - JAVASCRIPT
// ==================================

// Get saved data from Local Storage
function getUsers() {
    return JSON.parse(localStorage.getItem("blogUsers")) || [];
}

function getBlogs() {
    return JSON.parse(localStorage.getItem("blogPosts")) || [];
}

// Save blogs
function saveBlogs(blogs) {
    localStorage.setItem("blogPosts", JSON.stringify(blogs));
}

// Create unique blog ID
function createId() {
    return Date.now().toString();
}

// Add sample blogs for first-time visitors
if (localStorage.getItem("blogPosts") === null) {
    const sampleBlogs = [
        {
            id: "1",
            title: "My First Blog",
            category: "Education",
            content: "Welcome to my first blog post on BlogSpace."
        },
        {
            id: "2",
            title: "Learning Web Development",
            category: "Technology",
            content: "My journey into HTML, CSS and JavaScript."
        },
        {
            id: "3",
            title: "Technology and AI",
            category: "Technology",
            content: "Exploring the world of Artificial Intelligence."
        }
    ];

    saveBlogs(sampleBlogs);
}

// ==================================
// REGISTRATION FUNCTION
// ==================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password.length < 6) {
            alert("Password must contain at least 6 characters!");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const users = getUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("This email is already registered!");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("blogUsers", JSON.stringify(users));

        alert("Registration successful! Please login.");

        window.location.href = "login.html";
    });
}

// ==================================
// LOGIN FUNCTION
// ==================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = getUsers();

        const validUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (validUser) {
            localStorage.setItem("currentUser", JSON.stringify({
                name: validUser.name,
                email: validUser.email
            }));

            alert("Login successful! Welcome to BlogSpace.");

            window.location.href = "dashboard.html";
        } else {
            alert("Invalid email or password. Please register first.");
        }
    });
}

// ==================================
// CREATE AND PUBLISH BLOG
// ==================================

const blogForm = document.getElementById("blogForm");

if (blogForm) {
    blogForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const title = document.getElementById("blogTitle").value.trim();
        const category = document.getElementById("blogCategory").value;
        const content = document.getElementById("blogContent").value.trim();

        if (!title || !category || !content) {
            alert("Please fill in all the fields!");
            return;
        }

        const blogs = getBlogs();

        blogs.push({
            id: createId(),
            title: title,
            category: category,
            content: content
        });

        saveBlogs(blogs);

        alert("Your blog has been published successfully!");

        window.location.href = "dashboard.html";
    });
}

// ==================================
// DISPLAY BLOGS ON DASHBOARD
// ==================================

const blogContainer = document.querySelector(".my-blogs .blog-container");

if (blogContainer) {

    function displayBlogs() {

        const blogs = getBlogs();

        blogContainer.replaceChildren();

        if (blogs.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No blog posts available. Create your first blog!";
            blogContainer.appendChild(message);
            return;
        }

        blogs.forEach(function(blog) {

            const card = document.createElement("div");
            card.className = "blog-card";

            const heading = document.createElement("h3");
            heading.textContent = blog.title;

            const category = document.createElement("small");
            category.textContent = "Category: " + blog.category;

            const paragraph = document.createElement("p");
            paragraph.textContent = blog.content;

            const actions = document.createElement("div");
            actions.className = "blog-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            // EDIT BLOG
            editButton.addEventListener("click", function() {

                const newTitle = prompt("Enter new blog title:", blog.title);

                if (newTitle === null) return;

                if (newTitle.trim() === "") {
                    alert("Blog title cannot be empty!");
                    return;
                }

                const newContent = prompt("Enter new blog content:", blog.content);

                if (newContent === null) return;

                if (newContent.trim() === "") {
                    alert("Blog content cannot be empty!");
                    return;
                }

                const updatedBlogs = getBlogs().map(item => {
                    if (item.id === blog.id) {
                        return {
                            ...item,
                            title: newTitle.trim(),
                            content: newContent.trim()
                        };
                    }
                    return item;
                });

                saveBlogs(updatedBlogs);
                displayBlogs();

                alert("Blog updated successfully!");
            });

            // DELETE BLOG
            deleteButton.addEventListener("click", function() {

                const confirmDelete = confirm(
                    "Are you sure you want to delete this blog?"
                );

                if (confirmDelete) {
                    const updatedBlogs = getBlogs().filter(
                        item => item.id !== blog.id
                    );

                    saveBlogs(updatedBlogs);
                    displayBlogs();

                    alert("Blog deleted successfully!");
                }
            });

            actions.appendChild(editButton);
            actions.appendChild(deleteButton);

            card.appendChild(heading);
            card.appendChild(category);
            card.appendChild(paragraph);
            card.appendChild(actions);

            blogContainer.appendChild(card);
        });
    }

    displayBlogs();
}

console.log("BlogSpace JavaScript loaded successfully!");

