// Sample data for blog posts
const blogPosts = [
  {
    id: 1,
    title: "Exploring Kudla's Stunning Beaches",
    author: "Anita Rao",
    date: "2025-10-01",
    content: "Kudla is known for its beautiful coastline featuring serene beaches like Panambur and Tannirbhavi. These beaches offer sandy shores and calm waves perfect for relaxation and water sports...",
    image: "beach1.jpeg",
    categories: ["Beaches", "Nature"],
    tags: ["beach", "sunset", "water sports"],
    comments: [
      { user: "Raj", text: "Loved the beach at Panambur!" },
      { user: "Sneha", text: "Great tips for family visits." }
    ]
  },
  {
    id: 2,
    title: "A Cultural Walk Through Kudla",
    author: "Mohan Pai",
    date: "2025-09-15",
    content: "Kudla’s rich culture is reflected in its temples, local festivals, and traditional art forms. Visitors should not miss the Kadri Manjunath temple and the Yakshagana dance performances...",
    image: "yakshagana.jpg",
    categories: ["Culture", "Festivals"],
    tags: ["temples", "dance", "heritage"],
    comments: [
      { user: "Anjali", text: "Loved learning about Yakshagana here." }
    ]
  },
  {
    id: 3,
    title: "Best Local Cuisine to Try in Kudla",
    author: "Sagar D'Souza",
    date: "2025-08-20",
    content: "Cuisine in Kudla is a blend of coastal flavors and South Indian spices. Try Mangalorean fish curry, neer dosa, and seafood thali for an authentic experience...",
    image: "food.jpg",
    categories: ["Food", "Local Life"],
    tags: ["seafood", "spices", "local dishes"],
    comments: []
  }
];

// Sample data for destinations
const destinations = [
  {
    id: 1,
    name: "Mangaluru City",
    description: "The commercial hub of the region, known for its historical sites and vibrant markets.",
    image: "city.jpg"
  },
  {
    id: 2,
    name: "St. Mary's Island",
    description: "Famous for its unique hexagonal basalt rock formations and beautiful beach.",
    image: "island.jpg"
  },
  {
    id: 3,
    name: "Panambur Beach",
    description: "A popular beach known for water sports and annual kite festivals.",
    image: "beach2.jpg"
  }
];

// Populate recent posts on home page
function populateRecentPosts() {
  const recentPostsList = document.getElementById('recent-posts-list');
  recentPostsList.innerHTML = '';
  const recentPosts = blogPosts.slice(0, 3); // show 3 recent posts

  recentPosts.forEach(post => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="#blog" onclick="showBlogPost(${post.id})">${post.title}</a>`;
    recentPostsList.appendChild(li);
  });
}

// Populate sidebar lists for categories, tags, recent posts
function populateSidebar() {
  const categorySet = new Set();
  const tagSet = new Set();

  blogPosts.forEach(post => {
    post.categories.forEach(cat => categorySet.add(cat));
    post.tags.forEach(tag => tagSet.add(tag));
  });

  const categoryList = document.getElementById('category-list');
  categoryList.innerHTML = '';
  categorySet.forEach(cat => {
    const li = document.createElement('li');
    li.textContent = cat;
    categoryList.appendChild(li);
  });

  const tagList = document.getElementById('tag-list');
  tagList.innerHTML = '';
  tagSet.forEach(tag => {
    const li = document.createElement('li');
    li.textContent = tag;
    tagList.appendChild(li);
  });

  const sidebarRecentPosts = document.getElementById('sidebar-recent-posts');
  sidebarRecentPosts.innerHTML = '';
  blogPosts.slice(0,3).forEach(post => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="#blog" onclick="showBlogPost(${post.id})">${post.title}</a>`;
    sidebarRecentPosts.appendChild(li);
  });
}

// Show blog post detail in blog section
function showBlogPost(postId) {
  const blogContainer = document.getElementById('blog-posts-container');
  const post = blogPosts.find(p => p.id === postId);
  if (!post) return;

  blogContainer.innerHTML = `
    <article class="blog-post">
      <h3>${post.title}</h3>
      <p class="meta">By ${post.author} | ${new Date(post.date).toLocaleDateString()}</p>
      <img src="${post.image}" alt="${post.title}" />
      <p>${post.content}</p>
      <section class="comments-section">
        <h4>Comments</h4>
        <ul class="comments-list" id="comments-list-${post.id}">
          ${post.comments.map(c => `<li><strong>${c.user}:</strong> ${c.text}</li>`).join('') }
        </ul>
        <form class="comment-form" onsubmit="addComment(event, ${post.id})">
          <textarea id="comment-input-${post.id}" placeholder="Add your comment" required></textarea>
          <br />
          <button type="submit">Post Comment</button>
        </form>
      </section>
    </article>
  `;

  // Highlight active blog nav link if needed
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  document.querySelector('a[href="#blog"]').classList.add('active');
}

// Add a comment to a blog post
function addComment(event, postId) {
  event.preventDefault();
  const textarea = document.getElementById(`comment-input-${postId}`);
  const commentText = textarea.value.trim();
  if (!commentText) return;

  const post = blogPosts.find(p => p.id === postId);
  post.comments.push({ user: "Visitor", text: commentText });

  // Refresh comments
  const commentsList = document.getElementById(`comments-list-${postId}`);
  commentsList.innerHTML += `<li><strong>Visitor:</strong> ${commentText}</li>`;

  textarea.value = '';
}

// Populate destinations
function populateDestinations() {
  const container = document.getElementById('destinations-container');
  container.innerHTML = '';
  destinations.forEach(dest => {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.innerHTML = `
      <img src="${dest.image}" alt="${dest.name}" />
      <h4>${dest.name}</h4>
      <p>${dest.description}</p>
    `;
    container.appendChild(card);
  });
}

// Newsletter subscription form handler
document.getElementById('newsletter-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('newsletter-email').value.trim();
  const message = document.getElementById('newsletter-message');

  if (email && validateEmail(email)) {
    message.textContent = "Thank you for subscribing!";
    message.style.color = "green";
    this.reset();
  } else {
    message.textContent = "Please enter a valid email address.";
    message.style.color = "red";
  }
});

// Contact form submission handling
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const contactMessage = document.getElementById('contact-message');

  // For demo, just showing success message
  contactMessage.textContent = "Thank you for contacting us, we will get back to you soon!";
  contactMessage.style.color = "green";
  this.reset();
});

// Email validation helper
function validateEmail(email) {
  const re = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  return re.test(email);
}

// Navigation active link switching
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function() {
    document.querySelectorAll('nav ul li a').forEach(a => a.classList.remove('active'));
    this.classList.add('active');
  });
});

// Initialize page on load
function init() {
  populateRecentPosts();
  populateSidebar();
  populateDestinations();
  showBlogPost(blogPosts[0].id); // Show first blog post by default
}

window.onload = init;
