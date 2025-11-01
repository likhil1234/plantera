// State Management
let state = {
  currentPage: 'home',
  currentProduct: null,
  userRole: 'customer',
  cart: [],
  favorites: [],
  purchaseHistory: [],
  products: [],
  categories: [
    { name: 'Indoor Plants', description: 'Perfect plants for your home interior', icon: '🪴' },
    { name: 'Outdoor Plants', description: 'Beautiful plants for your garden', icon: '🌻' },
    { name: 'Accessories', description: 'Everything you need for plant care', icon: '🛠️' },
    { name: 'Plant Care', description: 'Tips and products for healthy plants', icon: '💚' }
  ],
  plantingTips: [
    { title: 'Proper Watering', description: 'Most plants die from overwatering. Check soil moisture before watering.' },
    { title: 'Light Requirements', description: 'Match your plant to the right light level in your home.' },
    { title: 'Regular Feeding', description: 'Feed plants during growing season (spring/summer) for best results.' },
    { title: 'Pest Prevention', description: 'Inspect plants regularly and isolate new plants for 2 weeks.' }
  ],
  filters: {
    category: [],
    priceRange: 'all',
    rating: 'all',
    search: ''
  },
  chatMessages: [
    { type: 'bot', text: 'Hello! Welcome to Plantera. How can I help you today?' }
  ],
  chatbotResponses: [
    { keywords: ['shipping', 'delivery', 'ship'], response: 'We offer Standard Shipping (5-7 business days, $5.99) and Express Shipping (2-3 business days, $12.99). Free shipping on orders over $50!' },
    { keywords: ['return', 'refund', 'exchange'], response: 'We have a 30-day return policy. Plants must be in original condition. Contact us at support@plantera.com to initiate a return.' },
    { keywords: ['care', 'how to', 'maintain', 'water'], response: 'Each product page has specific care instructions. Generally: water when soil is dry, provide appropriate light, and fertilize monthly during growing season.' },
    { keywords: ['track', 'order', 'status'], response: 'To track your order, please check your email for tracking information sent after shipment. You can also view order history in your profile.' },
    { keywords: ['payment', 'pay', 'credit card'], response: 'We accept all major credit cards, PayPal, and Apple Pay. All transactions are secure and encrypted.' },
    { keywords: ['help', 'support', 'contact'], response: 'Need help? Email us at support@plantera.com or call (555) 123-4567. We\'re here Monday-Friday, 9 AM - 6 PM EST.' },
    { keywords: ['hello', 'hi', 'hey'], response: 'Hello! Welcome to Plantera. How can I help you today? Ask me about products, shipping, care tips, or anything else!' }
  ],
  defaultChatResponse: 'Thanks for your question! For specific inquiries, please email support@plantera.com or check our FAQ page. I can help with shipping, returns, plant care, and order tracking!'
};

// Initialize products data
state.products = [
  { id: 1, name: 'Monstera Deliciosa', category: 'Indoor Plants', description: 'A stunning tropical plant with large, split leaves. Perfect for adding a tropical vibe to your home.', price: 35, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500', stock: 25, plantingTips: 'Place in bright, indirect light. Water when top 2 inches of soil are dry.', reviews: [{ userId: 'user1', name: 'Sarah M.', rating: 5, comment: 'Beautiful plant! Arrived in perfect condition.', date: '2025-10-15' }, { userId: 'user2', name: 'John D.', rating: 4, comment: 'Healthy plant, but smaller than expected.', date: '2025-10-10' }], averageRating: 4.5 },
  { id: 2, name: 'Snake Plant', category: 'Indoor Plants', description: 'Low-maintenance plant that purifies air. Ideal for beginners and low-light spaces.', price: 22, image: 'https://images.unsplash.com/photo-1593482892290-c86aedb1291b?w=500', stock: 40, plantingTips: 'Thrives in any light condition. Water every 2-3 weeks.', reviews: [{ userId: 'user3', name: 'Emily R.', rating: 5, comment: 'Super easy to care for! Looks great in my office.', date: '2025-10-12' }], averageRating: 5 },
  { id: 3, name: 'Golden Pothos', category: 'Indoor Plants', description: 'Trailing vine plant with heart-shaped leaves. Grows quickly and is very forgiving.', price: 18, image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=500', stock: 35, plantingTips: 'Tolerates low light. Water when soil feels dry to touch.', reviews: [{ userId: 'user4', name: 'Mike T.', rating: 5, comment: 'Growing like crazy! Very happy with this purchase.', date: '2025-10-08' }, { userId: 'user5', name: 'Lisa K.', rating: 4, comment: 'Nice plant, arrived healthy.', date: '2025-10-05' }], averageRating: 4.5 },
  { id: 4, name: 'Peace Lily', category: 'Indoor Plants', description: 'Elegant flowering plant with white blooms. Excellent air purifier.', price: 28, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=500', stock: 15, plantingTips: 'Keep soil moist. Prefers indirect light and high humidity.', reviews: [{ userId: 'user6', name: 'Amanda P.', rating: 5, comment: 'Beautiful flowers! Love this plant.', date: '2025-10-18' }], averageRating: 5 },
  { id: 5, name: 'Rose Bush', category: 'Outdoor Plants', description: 'Classic red roses perfect for your garden. Blooms throughout spring and summer.', price: 45, image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500', stock: 12, plantingTips: 'Needs full sun (6+ hours). Water deeply twice a week.', reviews: [{ userId: 'user7', name: 'David L.', rating: 4, comment: 'Nice healthy rose bush. Blooming already!', date: '2025-10-14' }, { userId: 'user8', name: 'Rachel S.', rating: 5, comment: 'Absolutely gorgeous roses! Highly recommend.', date: '2025-10-11' }], averageRating: 4.5 },
  { id: 6, name: 'Lavender Plant', category: 'Outdoor Plants', description: 'Fragrant purple flowers. Great for gardens and attracts pollinators.', price: 25, image: 'https://images.unsplash.com/photo-1611251135414-9c0d27eebf96?w=500', stock: 30, plantingTips: 'Full sun required. Water sparingly, prefers dry soil.', reviews: [{ userId: 'user9', name: 'Karen W.', rating: 5, comment: 'Smells amazing! Perfect for my herb garden.', date: '2025-10-16' }], averageRating: 5 },
  { id: 7, name: 'Tomato Plant', category: 'Outdoor Plants', description: 'Organic heirloom tomato plant. Produces delicious red tomatoes.', price: 15, image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=500', stock: 20, plantingTips: 'Full sun and regular watering. Support with stakes or cages.', reviews: [{ userId: 'user10', name: 'Tom B.', rating: 4, comment: 'Growing well, looking forward to harvest!', date: '2025-10-13' }], averageRating: 4 },
  { id: 8, name: 'Ceramic Plant Pot - White', category: 'Accessories', description: 'Modern minimalist ceramic pot with drainage hole. 6-inch diameter.', price: 12, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500', stock: 50, reviews: [{ userId: 'user11', name: 'Jessica H.', rating: 5, comment: 'Perfect size and looks great with my plants!', date: '2025-10-17' }, { userId: 'user12', name: 'Chris M.', rating: 4, comment: 'Nice quality pot. Wish it came in more colors.', date: '2025-10-09' }], averageRating: 4.5 },
  { id: 9, name: 'Organic Fertilizer', category: 'Accessories', description: 'All-purpose organic plant food. 2 lb bag, lasts 3-4 months.', price: 14, image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500', stock: 60, reviews: [{ userId: 'user13', name: 'Maria G.', rating: 5, comment: 'My plants are thriving since using this!', date: '2025-10-19' }], averageRating: 5 },
  { id: 10, name: 'Garden Tool Set', category: 'Accessories', description: '5-piece stainless steel tool set with ergonomic handles. Includes trowel, rake, and more.', price: 32, image: 'https://images.unsplash.com/photo-1617576683093-6ab8912d7152?w=500', stock: 18, reviews: [{ userId: 'user14', name: 'Robert J.', rating: 4, comment: 'Good quality tools for the price.', date: '2025-10-07' }, { userId: 'user15', name: 'Nancy K.', rating: 5, comment: 'Sturdy and well-made. Perfect for my garden.', date: '2025-10-04' }], averageRating: 4.5 },
  { id: 11, name: 'Watering Can - Copper', category: 'Accessories', description: 'Stylish copper watering can with long spout. 1.5-gallon capacity.', price: 28, image: 'https://images.unsplash.com/photo-1563171084-d49e54021584?w=500', stock: 22, reviews: [{ userId: 'user16', name: 'Sophie L.', rating: 5, comment: 'Beautiful and functional! Love the design.', date: '2025-10-20' }], averageRating: 5 },
  { id: 12, name: 'Succulent Collection', category: 'Indoor Plants', description: 'Set of 4 assorted mini succulents. Perfect for small spaces.', price: 24, image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=500', stock: 0, plantingTips: 'Bright indirect light. Water every 2-3 weeks, let soil dry completely.', reviews: [{ userId: 'user17', name: 'Alex P.', rating: 5, comment: 'Cute little plants! Great value for 4.', date: '2025-10-06' }], averageRating: 5 }
];

// Utility Functions
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function updateCartCount() {
  const cartCount = document.getElementById('cartCount');
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

function navigateTo(page) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(p => p.style.display = 'none');
  
  const targetPage = document.getElementById(`${page}Page`);
  if (targetPage) {
    targetPage.style.display = 'block';
    state.currentPage = page;
  }
  
  // Update navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.style.fontWeight = link.dataset.page === page ? '600' : '500';
  });
  
  // Render page content
  switch(page) {
    case 'home':
      renderHomePage();
      break;
    case 'products':
      renderProductsPage();
      break;
    case 'cart':
      renderCartPage();
      break;
    case 'profile':
      renderProfilePage();
      break;
    case 'admin':
      if (state.userRole === 'admin') {
        renderAdminPage();
      }
      break;
  }
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let stars = '★'.repeat(fullStars);
  if (hasHalfStar) stars += '☆';
  const emptyStars = 5 - Math.ceil(rating);
  stars += '☆'.repeat(emptyStars);
  return stars;
}

// Home Page Rendering
function renderHomePage() {
  // Render categories
  const categoriesGrid = document.getElementById('categoriesGrid');
  categoriesGrid.innerHTML = state.categories.map(cat => `
    <div class="category-card" onclick="filterByCategory('${cat.name}')">
      <div class="category-icon">${cat.icon}</div>
      <h3 class="category-name">${cat.name}</h3>
      <p class="category-description">${cat.description}</p>
    </div>
  `).join('');
  
  // Render featured products (first 6)
  const featuredProducts = document.getElementById('featuredProducts');
  const products = state.products.slice(0, 6);
  featuredProducts.innerHTML = products.map(product => createProductCard(product)).join('');
  
  // Render planting tips
  const tipsGrid = document.getElementById('tipsGrid');
  tipsGrid.innerHTML = state.plantingTips.map(tip => `
    <div class="tip-card">
      <h3 class="tip-title">${tip.title}</h3>
      <p class="tip-description">${tip.description}</p>
    </div>
  `).join('');
}

function createProductCard(product) {
  const inStock = product.stock > 0;
  return `
    <div class="product-card" onclick="viewProductDetail(${product.id})">
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <span class="stars">${renderStars(product.averageRating)}</span>
          <span>(${product.reviews.length})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">$${product.price}</span>
          <span class="stock-status ${inStock ? 'in-stock' : 'out-of-stock'}">
            ${inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        <div class="product-actions" onclick="event.stopPropagation()">
          <button class="btn btn--primary btn--sm btn--full-width" 
                  ${!inStock ? 'disabled' : ''}
                  onclick="addToCart(${product.id})">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}

function filterByCategory(category) {
  state.filters.category = [category];
  navigateTo('products');
}

// Products Page
function renderProductsPage() {
  renderCategoryFilters();
  renderPriceFilters();
  renderRatingFilters();
  renderFilteredProducts();
}

function renderCategoryFilters() {
  const categoryFilters = document.getElementById('categoryFilters');
  const categories = [...new Set(state.products.map(p => p.category))];
  categoryFilters.innerHTML = categories.map(cat => `
    <div class="filter-option">
      <input type="checkbox" id="cat-${cat}" value="${cat}" 
             ${state.filters.category.includes(cat) ? 'checked' : ''}
             onchange="toggleCategoryFilter('${cat}')">
      <label for="cat-${cat}">${cat}</label>
    </div>
  `).join('');
}

function renderPriceFilters() {
  const priceFilters = document.getElementById('priceFilters');
  priceFilters.innerHTML = `
    <div class="filter-option">
      <input type="radio" name="price" id="price-all" value="all" 
             ${state.filters.priceRange === 'all' ? 'checked' : ''}
             onchange="setPriceFilter('all')">
      <label for="price-all">All Prices</label>
    </div>
    <div class="filter-option">
      <input type="radio" name="price" id="price-low" value="low" 
             ${state.filters.priceRange === 'low' ? 'checked' : ''}
             onchange="setPriceFilter('low')">
      <label for="price-low">Under $20</label>
    </div>
    <div class="filter-option">
      <input type="radio" name="price" id="price-mid" value="mid" 
             ${state.filters.priceRange === 'mid' ? 'checked' : ''}
             onchange="setPriceFilter('mid')">
      <label for="price-mid">$20 - $35</label>
    </div>
    <div class="filter-option">
      <input type="radio" name="price" id="price-high" value="high" 
             ${state.filters.priceRange === 'high' ? 'checked' : ''}
             onchange="setPriceFilter('high')">
      <label for="price-high">Over $35</label>
    </div>
  `;
}

function renderRatingFilters() {
  const ratingFilters = document.getElementById('ratingFilters');
  ratingFilters.innerHTML = `
    <div class="filter-option">
      <input type="radio" name="rating" id="rating-all" value="all" 
             ${state.filters.rating === 'all' ? 'checked' : ''}
             onchange="setRatingFilter('all')">
      <label for="rating-all">All Ratings</label>
    </div>
    <div class="filter-option">
      <input type="radio" name="rating" id="rating-4" value="4" 
             ${state.filters.rating === '4' ? 'checked' : ''}
             onchange="setRatingFilter('4')">
      <label for="rating-4">4+ Stars</label>
    </div>
    <div class="filter-option">
      <input type="radio" name="rating" id="rating-5" value="5" 
             ${state.filters.rating === '5' ? 'checked' : ''}
             onchange="setRatingFilter('5')">
      <label for="rating-5">5 Stars</label>
    </div>
  `;
}

function toggleCategoryFilter(category) {
  if (state.filters.category.includes(category)) {
    state.filters.category = state.filters.category.filter(c => c !== category);
  } else {
    state.filters.category.push(category);
  }
  renderFilteredProducts();
}

function setPriceFilter(range) {
  state.filters.priceRange = range;
  renderFilteredProducts();
}

function setRatingFilter(rating) {
  state.filters.rating = rating;
  renderFilteredProducts();
}

function renderFilteredProducts() {
  let filtered = state.products;
  
  // Apply category filter
  if (state.filters.category.length > 0) {
    filtered = filtered.filter(p => state.filters.category.includes(p.category));
  }
  
  // Apply price filter
  if (state.filters.priceRange === 'low') {
    filtered = filtered.filter(p => p.price < 20);
  } else if (state.filters.priceRange === 'mid') {
    filtered = filtered.filter(p => p.price >= 20 && p.price <= 35);
  } else if (state.filters.priceRange === 'high') {
    filtered = filtered.filter(p => p.price > 35);
  }
  
  // Apply rating filter
  if (state.filters.rating === '4') {
    filtered = filtered.filter(p => p.averageRating >= 4);
  } else if (state.filters.rating === '5') {
    filtered = filtered.filter(p => p.averageRating === 5);
  }
  
  // Apply search filter
  if (state.filters.search) {
    const search = state.filters.search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search)
    );
  }
  
  const productsContainer = document.getElementById('allProducts');
  const noResults = document.getElementById('noResults');
  
  if (filtered.length === 0) {
    productsContainer.innerHTML = '';
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
    productsContainer.innerHTML = filtered.map(product => createProductCard(product)).join('');
  }
}

function clearFilters() {
  state.filters = {
    category: [],
    priceRange: 'all',
    rating: 'all',
    search: ''
  };
  document.getElementById('searchInput').value = '';
  renderProductsPage();
}

// Product Detail Page
function viewProductDetail(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;
  
  state.currentProduct = product;
  const container = document.getElementById('productDetailContent');
  
  container.innerHTML = `
    <div class="product-detail-grid">
      <div>
        <img src="${product.image}" alt="${product.name}" class="product-detail-image">
      </div>
      <div class="product-detail-info">
        <div class="product-category">${product.category}</div>
        <h1>${product.name}</h1>
        <div class="product-rating">
          <span class="stars">${renderStars(product.averageRating)}</span>
          <span>(${product.reviews.length} reviews)</span>
        </div>
        <p class="product-detail-description">${product.description}</p>
        <div class="product-meta">
          <div><strong>Price:</strong> <span class="product-price">$${product.price}</span></div>
          <div><strong>Stock:</strong> <span class="stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}">
            ${product.stock > 0 ? `${product.stock} available` : 'Out of Stock'}
          </span></div>
          ${product.plantingTips ? `<div><strong>Care Tips:</strong> ${product.plantingTips}</div>` : ''}
        </div>
        <div class="quantity-selector">
          <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
          <span class="quantity-value" id="detailQuantity">1</span>
          <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
        </div>
        <div class="product-actions">
          <button class="btn btn--primary" 
                  ${product.stock === 0 ? 'disabled' : ''}
                  onclick="addToCartFromDetail()">
            Add to Cart
          </button>
          <button class="btn btn--outline" onclick="toggleFavorite(${product.id})">
            ${isFavorite(product.id) ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
    
    <div class="reviews-section">
      <h2>Customer Reviews</h2>
      <div>
        ${product.reviews.map(review => `
          <div class="review-card">
            <div class="review-header">
              <div>
                <div class="review-author">${review.name}</div>
                <div class="product-rating">
                  <span class="stars">${renderStars(review.rating)}</span>
                </div>
              </div>
              <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">
                ${review.date}
              </div>
            </div>
            <p class="review-comment">${review.comment}</p>
          </div>
        `).join('')}
      </div>
      
      <div class="add-review-form">
        <h3>Write a Review</h3>
        <form onsubmit="submitReview(event, ${product.id})">
          <div class="form-group">
            <label class="form-label">Your Name</label>
            <input type="text" class="form-control" id="reviewName" required>
          </div>
          <div class="form-group">
            <label class="form-label">Rating</label>
            <select class="form-control" id="reviewRating" required>
              <option value="5">5 Stars - Excellent</option>
              <option value="4">4 Stars - Good</option>
              <option value="3">3 Stars - Average</option>
              <option value="2">2 Stars - Poor</option>
              <option value="1">1 Star - Terrible</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Your Review</label>
            <textarea class="form-control" id="reviewComment" rows="4" required></textarea>
          </div>
          <button type="submit" class="btn btn--primary">Submit Review</button>
        </form>
      </div>
    </div>
    
    <div class="related-products">
      <h2>Related Products</h2>
      <div class="products-grid">
        ${getRelatedProducts(product).map(p => createProductCard(p)).join('')}
      </div>
    </div>
  `;
  
  navigateTo('productDetail');
}

function changeQuantity(delta) {
  const quantityEl = document.getElementById('detailQuantity');
  let quantity = parseInt(quantityEl.textContent);
  quantity = Math.max(1, Math.min(quantity + delta, state.currentProduct.stock));
  quantityEl.textContent = quantity;
}

function addToCartFromDetail() {
  const quantity = parseInt(document.getElementById('detailQuantity').textContent);
  addToCart(state.currentProduct.id, quantity);
}

function getRelatedProducts(product) {
  return state.products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);
}

function submitReview(event, productId) {
  event.preventDefault();
  
  const name = document.getElementById('reviewName').value;
  const rating = parseInt(document.getElementById('reviewRating').value);
  const comment = document.getElementById('reviewComment').value;
  
  const product = state.products.find(p => p.id === productId);
  if (!product) return;
  
  const newReview = {
    userId: 'user' + Date.now(),
    name: name,
    rating: rating,
    comment: comment,
    date: new Date().toISOString().split('T')[0]
  };
  
  product.reviews.push(newReview);
  
  // Recalculate average rating
  const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
  product.averageRating = totalRating / product.reviews.length;
  
  showToast('Review submitted successfully!');
  viewProductDetail(productId);
}

// Cart Functions
function addToCart(productId, quantity = 1) {
  const product = state.products.find(p => p.id === productId);
  if (!product || product.stock === 0) return;
  
  const existingItem = state.cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity = Math.min(existingItem.quantity + quantity, product.stock);
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }
  
  updateCartCount();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  updateCartCount();
  renderCartPage();
}

function updateCartItemQuantity(productId, delta) {
  const item = state.cart.find(item => item.id === productId);
  if (!item) return;
  
  const product = state.products.find(p => p.id === productId);
  item.quantity = Math.max(1, Math.min(item.quantity + delta, product.stock));
  
  updateCartCount();
  renderCartPage();
}

function renderCartPage() {
  const cartItems = document.getElementById('cartItems');
  const cartSummary = document.getElementById('cartSummary');
  
  if (state.cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some plants to get started!</p>
        <button class="btn btn--primary" onclick="navigateTo('products')">Continue Shopping</button>
      </div>
    `;
    cartSummary.innerHTML = '';
    return;
  }
  
  cartItems.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-info">
        <h3 class="cart-item-name">${item.name}</h3>
        <div class="product-price">$${item.price}</div>
      </div>
      <div class="cart-item-controls">
        <div class="cart-item-quantity">
          <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, -1)">-</button>
          <span class="quantity-value">${item.quantity}</span>
          <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, 1)">+</button>
        </div>
        <div><strong>$${(item.price * item.quantity).toFixed(2)}</strong></div>
        <button class="btn btn--sm btn--outline" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
  
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;
  
  cartSummary.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row">
      <span>Subtotal:</span>
      <span>$${subtotal.toFixed(2)}</span>
    </div>
    <div class="summary-row">
      <span>Shipping:</span>
      <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
    </div>
    <div class="summary-row total">
      <span>Total:</span>
      <span>$${total.toFixed(2)}</span>
    </div>
    <button class="btn btn--primary btn--full-width" onclick="checkout()">Proceed to Checkout</button>
    <button class="btn btn--outline btn--full-width" onclick="navigateTo('products')">Continue Shopping</button>
  `;
}

function checkout() {
  if (state.cart.length === 0) return;
  
  const order = {
    id: 'ORD' + Date.now(),
    date: new Date().toISOString().split('T')[0],
    items: [...state.cart],
    total: state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + (state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) > 50 ? 0 : 5.99)
  };
  
  state.purchaseHistory.push(order);
  state.cart = [];
  updateCartCount();
  
  showToast('Order placed successfully! Order #' + order.id);
  navigateTo('profile');
}

// Favorites
function isFavorite(productId) {
  return state.favorites.includes(productId);
}

function toggleFavorite(productId) {
  if (isFavorite(productId)) {
    state.favorites = state.favorites.filter(id => id !== productId);
    showToast('Removed from favorites');
  } else {
    state.favorites.push(productId);
    showToast('Added to favorites');
  }
  
  if (state.currentPage === 'productDetail') {
    viewProductDetail(productId);
  } else if (state.currentPage === 'profile') {
    renderProfilePage();
  }
}

// Profile Page
function renderProfilePage() {
  const purchaseHistory = document.getElementById('purchaseHistory');
  const favoritesList = document.getElementById('favoritesList');
  
  if (state.purchaseHistory.length === 0) {
    purchaseHistory.innerHTML = '<p style="color: var(--color-text-secondary);">No orders yet</p>';
  } else {
    purchaseHistory.innerHTML = state.purchaseHistory.map(order => `
      <div class="order-item">
        <div><strong>Order #${order.id}</strong></div>
        <div>Date: ${order.date}</div>
        <div>Items: ${order.items.length}</div>
        <div><strong>Total: $${order.total.toFixed(2)}</strong></div>
      </div>
    `).join('');
  }
  
  if (state.favorites.length === 0) {
    favoritesList.innerHTML = '<p style="color: var(--color-text-secondary);">No favorites yet</p>';
  } else {
    const favoriteProducts = state.products.filter(p => state.favorites.includes(p.id));
    favoritesList.innerHTML = favoriteProducts.map(product => createProductCard(product)).join('');
  }
}

// Admin Functions
function renderAdminPage() {
  renderAdminProducts();
  renderAdminReviews();
}

function renderAdminProducts() {
  const adminProductsList = document.getElementById('adminProductsList');
  adminProductsList.innerHTML = state.products.map(product => `
    <div class="admin-product-item">
      <img src="${product.image}" alt="${product.name}" class="admin-product-image">
      <div>
        <h4>${product.name}</h4>
        <p>${product.category} - $${product.price}</p>
        <p>Stock: ${product.stock}</p>
      </div>
      <div class="admin-product-actions">
        <button class="btn btn--sm btn--outline" onclick="editProduct(${product.id})">Edit</button>
        <button class="btn btn--sm btn--danger" onclick="deleteProduct(${product.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

function renderAdminReviews() {
  const reviewsList = document.getElementById('reviewsList');
  const allReviews = [];
  
  state.products.forEach(product => {
    product.reviews.forEach(review => {
      allReviews.push({ ...review, productName: product.name, productId: product.id });
    });
  });
  
  if (allReviews.length === 0) {
    reviewsList.innerHTML = '<p>No reviews yet</p>';
    return;
  }
  
  reviewsList.innerHTML = allReviews.map((review, index) => `
    <div class="review-item">
      <div class="review-item-header">
        <div>
          <strong>${review.name}</strong> on ${review.productName}
          <div class="product-rating">
            <span class="stars">${renderStars(review.rating)}</span>
          </div>
        </div>
        <button class="btn btn--sm btn--danger" onclick="deleteReview(${review.productId}, '${review.userId}')">Delete</button>
      </div>
      <p>${review.comment}</p>
    </div>
  `).join('');
}

function deleteProduct(productId) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  
  state.products = state.products.filter(p => p.id !== productId);
  showToast('Product deleted');
  renderAdminProducts();
}

function editProduct(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;
  
  document.getElementById('productName').value = product.name;
  document.getElementById('productDescription').value = product.description;
  document.getElementById('productCategory').value = product.category;
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productStock').value = product.stock;
  document.getElementById('productImage').value = product.image;
  
  document.getElementById('addProductForm').style.display = 'block';
  document.getElementById('showAddProduct').textContent = 'Update Product';
  document.getElementById('productForm').setAttribute('data-edit-id', productId);
}

function deleteReview(productId, userId) {
  if (!confirm('Are you sure you want to delete this review?')) return;
  
  const product = state.products.find(p => p.id === productId);
  if (!product) return;
  
  product.reviews = product.reviews.filter(r => r.userId !== userId);
  
  // Recalculate average rating
  if (product.reviews.length > 0) {
    const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.averageRating = totalRating / product.reviews.length;
  } else {
    product.averageRating = 0;
  }
  
  showToast('Review deleted');
  renderAdminReviews();
}

// Chatbot Functions
function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  
  if (!message) return;
  
  // Add user message
  state.chatMessages.push({ type: 'user', text: message });
  
  // Find matching response
  let response = state.defaultChatResponse;
  const messageLower = message.toLowerCase();
  
  for (const bot of state.chatbotResponses) {
    if (bot.keywords.some(keyword => messageLower.includes(keyword))) {
      response = bot.response;
      break;
    }
  }
  
  // Add bot response
  setTimeout(() => {
    state.chatMessages.push({ type: 'bot', text: response });
    renderChatMessages();
  }, 500);
  
  input.value = '';
  renderChatMessages();
}

function renderChatMessages() {
  const messagesContainer = document.getElementById('chatbotMessages');
  messagesContainer.innerHTML = state.chatMessages.map(msg => `
    <div class="chat-message ${msg.type}-message">
      <p>${msg.text}</p>
    </div>
  `).join('');
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  // Navigation
  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.target.dataset.page || e.target.closest('[data-page]').dataset.page;
      if (page === 'admin' && state.userRole !== 'admin') {
        showToast('Switch to admin role first');
        return;
      }
      navigateTo(page);
    });
  });
  
  // Cart icon
  document.getElementById('cartIcon').addEventListener('click', () => {
    navigateTo('cart');
  });
  
  // User dropdown toggle
  document.getElementById('userToggle').addEventListener('click', () => {
    document.getElementById('userDropdown').classList.toggle('show');
  });
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu')) {
      document.getElementById('userDropdown').classList.remove('show');
    }
  });
  
  // Role switcher
  document.getElementById('switchRole').addEventListener('click', () => {
    state.userRole = state.userRole === 'customer' ? 'admin' : 'customer';
    document.getElementById('roleText').textContent = state.userRole === 'customer' ? 'Admin' : 'Customer';
    document.getElementById('adminLink').style.display = state.userRole === 'admin' ? 'block' : 'none';
    showToast(`Switched to ${state.userRole} mode`);
    navigateTo('home');
  });
  
  // Search
  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.filters.search = e.target.value;
    renderFilteredProducts();
  });
  
  // Clear filters
  document.getElementById('clearFilters').addEventListener('click', clearFilters);
  
  // Back to products
  document.getElementById('backToProducts').addEventListener('click', () => {
    navigateTo('products');
  });
  
  // Change avatar
  document.getElementById('changeAvatar').addEventListener('click', () => {
    const avatars = ['👤', '😊', '🌱', '🌿', '🌳', '🌺', '🌸', '🌼'];
    const random = avatars[Math.floor(Math.random() * avatars.length)];
    document.getElementById('profileAvatar').textContent = random;
    showToast('Avatar updated!');
  });
  
  // Admin - Show add product form
  document.getElementById('showAddProduct').addEventListener('click', () => {
    const form = document.getElementById('addProductForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
    document.getElementById('productForm').removeAttribute('data-edit-id');
    document.getElementById('productForm').reset();
  });
  
  // Admin - Cancel add product
  document.getElementById('cancelAddProduct').addEventListener('click', () => {
    document.getElementById('addProductForm').style.display = 'none';
    document.getElementById('productForm').reset();
    document.getElementById('productForm').removeAttribute('data-edit-id');
  });
  
  // Admin - Product form submit
  document.getElementById('productForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const editId = e.target.getAttribute('data-edit-id');
    const productData = {
      name: document.getElementById('productName').value,
      description: document.getElementById('productDescription').value,
      category: document.getElementById('productCategory').value,
      price: parseFloat(document.getElementById('productPrice').value),
      stock: parseInt(document.getElementById('productStock').value),
      image: document.getElementById('productImage').value,
      reviews: [],
      averageRating: 0
    };
    
    if (editId) {
      // Update existing product
      const product = state.products.find(p => p.id === parseInt(editId));
      if (product) {
        Object.assign(product, productData);
        showToast('Product updated successfully!');
      }
    } else {
      // Add new product
      productData.id = Math.max(...state.products.map(p => p.id)) + 1;
      state.products.push(productData);
      showToast('Product added successfully!');
    }
    
    document.getElementById('addProductForm').style.display = 'none';
    e.target.reset();
    e.target.removeAttribute('data-edit-id');
    renderAdminProducts();
  });
  
  // Chatbot toggle
  document.getElementById('chatbotToggle').addEventListener('click', () => {
    document.getElementById('chatbotWindow').style.display = 'block';
  });
  
  // Chatbot close
  document.getElementById('chatbotClose').addEventListener('click', () => {
    document.getElementById('chatbotWindow').style.display = 'none';
  });
  
  // Chatbot send
  document.getElementById('chatSend').addEventListener('click', sendChatMessage);
  
  // Chatbot input enter key
  document.getElementById('chatInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendChatMessage();
    }
  });
  
  // Initialize
  updateCartCount();
  navigateTo('home');
  document.getElementById('adminLink').style.display = 'none';
});

// Make functions globally accessible
window.navigateTo = navigateTo;
window.viewProductDetail = viewProductDetail;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.changeQuantity = changeQuantity;
window.addToCartFromDetail = addToCartFromDetail;
window.toggleFavorite = toggleFavorite;
window.filterByCategory = filterByCategory;
window.toggleCategoryFilter = toggleCategoryFilter;
window.setPriceFilter = setPriceFilter;
window.setRatingFilter = setRatingFilter;
window.clearFilters = clearFilters;
window.submitReview = submitReview;
window.checkout = checkout;
window.deleteProduct = deleteProduct;
window.editProduct = editProduct;
window.deleteReview = deleteReview;