// Interactive elements (e.g., search, login, booking) will go here
// This is a placeholder for your app's logic

// Service categories data
const serviceCategories = [
  { id: 1, name: "Tour Guides", icon: "🗺️", description: "Local experts to show you hidden gems" },
  { id: 2, name: "Transportation", icon: "🚗", description: "Local drivers and transport services" },
  { id: 3, name: "Translation", icon: "🗣️", description: "Language assistance and interpretation" },
  { id: 4, name: "Cultural Experiences", icon: "🎭", description: "Authentic local cultural activities" },
  { id: 5, name: "Photography", icon: "📸", description: "Professional local photographers" },
  { id: 6, name: "Food & Dining", icon: "🍽️", description: "Local food tours and dining experiences" }
];

// Featured providers data
const featuredProviders = [
  {
    id: 1,
    name: "Ravi Kumar",
    service: "Heritage Tour Guide",
    location: "Delhi, India",
    rating: 4.9,
    reviews: 127,
    price: "₹1,500/day",
    languages: ["Hindi", "English", "Punjabi"],
    experience: "8 years"
  },
  {
    id: 2,
    name: "Priya Sharma",
    service: "Cultural Experience Host",
    location: "Jaipur, India",
    rating: 4.8,
    reviews: 89,
    price: "₹2,000/day",
    languages: ["Hindi", "English", "Rajasthani"],
    experience: "5 years"
  },
  {
    id: 3,
    name: "Amit Singh",
    service: "Local Driver & Guide",
    location: "Agra, India",
    rating: 4.7,
    reviews: 156,
    price: "₹1,800/day",
    languages: ["Hindi", "English", "Urdu"],
    experience: "10 years"
  }
];

// Testimonials data
const testimonials = [
  {
    name: "Sarah Johnson",
    country: "USA",
    rating: 5,
    text: "Amazing experience! Ravi showed us places we would never have found on our own. Highly recommended!",
    service: "Heritage Tour"
  },
  {
    name: "Mark Thompson",
    country: "UK",
    rating: 5,
    text: "Priya made our cultural experience unforgettable. Her knowledge of local traditions was incredible.",
    service: "Cultural Experience"
  },
  {
    name: "Lisa Chen",
    country: "Australia",
    rating: 5,
    text: "Safe, reliable, and knowledgeable. Amit made our trip to Agra perfect.",
    service: "Transportation & Guide"
  }
];

// Here you can add your own interactive logic, e.g., search, login, booking functions
document.addEventListener('DOMContentLoaded', function() {
  console.log('YourGuide.com is ready!');
  // Add your JavaScript logic here
});

// Example: Search functionality
document.querySelector('.search-btn').addEventListener('click', function() {
  const location = document.getElementById('searchLocation').value;
  const category = document.getElementById('searchCategory').value;
  alert(`Searching for ${category} in ${location}`);
});

// Example: Login/Signup buttons
document.getElementById('loginBtn').addEventListener('click', function() {
  alert('Login form will open here.');
});

document.getElementById('signupBtn').addEventListener('click', function() {
  alert('Signup form will open here.');
});
