import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Leaf, Clock, Star, MapPin, Heart, User, TrendingUp, Filter, X, Check, ChevronRight, Package, CreditCard, Home } from 'lucide-react';

// Mock data
const RESTAURANTS = [
  {
    id: 1,
    name: "Green Bowl Kitchen",
    cuisine: "Healthy Bowls",
    rating: 4.8,
    deliveryTime: "20-30",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    eco: true,
    tags: ["vegan", "organic", "local"],
    distance: "1.2 km",
    menu: [
      { id: 101, name: "Buddha Bowl", price: 12.99, calories: 450, protein: 18, tags: ["vegan", "high-protein"] },
      { id: 102, name: "Quinoa Power Bowl", price: 13.99, calories: 520, protein: 22, tags: ["vegan", "gluten-free"] },
      { id: 103, name: "Mediterranean Bowl", price: 14.99, calories: 480, protein: 20, tags: ["vegetarian"] }
    ]
  },
  {
    id: 2,
    name: "Ocean Fresh Sushi",
    cuisine: "Japanese",
    rating: 4.9,
    deliveryTime: "30-40",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
    eco: true,
    tags: ["sustainable-seafood", "local"],
    distance: "2.5 km",
    menu: [
      { id: 201, name: "Salmon Sashimi", price: 18.99, calories: 350, protein: 35, tags: ["high-protein", "low-carb"] },
      { id: 202, name: "Vegan Roll Combo", price: 16.99, calories: 420, protein: 12, tags: ["vegan"] },
      { id: 203, name: "Poke Bowl", price: 17.99, calories: 480, protein: 28, tags: ["high-protein"] }
    ]
  },
  {
    id: 3,
    name: "Plant Power Cafe",
    cuisine: "Vegan Comfort",
    rating: 4.7,
    deliveryTime: "25-35",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    eco: true,
    tags: ["vegan", "organic", "eco-packaging"],
    distance: "0.8 km",
    menu: [
      { id: 301, name: "Beyond Burger", price: 14.99, calories: 520, protein: 25, tags: ["vegan", "high-protein"] },
      { id: 302, name: "Jackfruit Tacos", price: 13.99, calories: 380, protein: 15, tags: ["vegan", "gluten-free"] },
      { id: 303, name: "Superfood Smoothie", price: 8.99, calories: 280, protein: 18, tags: ["vegan", "low-calorie"] }
    ]
  },
  {
    id: 4,
    name: "Thai Garden",
    cuisine: "Thai",
    rating: 4.6,
    deliveryTime: "35-45",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop",
    eco: false,
    tags: ["spicy", "authentic"],
    distance: "3.2 km",
    menu: [
      { id: 401, name: "Pad Thai", price: 12.99, calories: 680, protein: 20, tags: ["vegetarian-option"] },
      { id: 402, name: "Green Curry", price: 13.99, calories: 550, protein: 25, tags: ["high-protein"] },
      { id: 403, name: "Tom Yum Soup", price: 9.99, calories: 180, protein: 12, tags: ["low-calorie"] }
    ]
  }
];

const DIET_FILTERS = [
  { id: 'vegan', label: 'Vegan', icon: Leaf },
  { id: 'vegetarian', label: 'Vegetarian', icon: Leaf },
  { id: 'gluten-free', label: 'Gluten-Free', icon: Package },
  { id: 'high-protein', label: 'High Protein', icon: TrendingUp },
  { id: 'low-calorie', label: 'Low Calorie', icon: Clock }
];

export default function EcoEatApp() {
  const [view, setView] = useState('home');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderTracking, setOrderTracking] = useState(null);
  const [favorites, setFavorites] = useState([1, 3]);

  useEffect(() => {
    if (orderTracking) {
      const timer = setTimeout(() => {
        if (orderTracking.status === 'preparing') {
          setOrderTracking({ ...orderTracking, status: 'picked-up', progress: 50 });
        } else if (orderTracking.status === 'picked-up') {
          setOrderTracking({ ...orderTracking, status: 'on-route', progress: 75 });
        } else if (orderTracking.status === 'on-route') {
          setOrderTracking({ ...orderTracking, status: 'delivered', progress: 100 });
        }
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [orderTracking]);

  const filteredRestaurants = RESTAURANTS.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         r.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilters = activeFilters.length === 0 || 
                          activeFilters.some(f => r.tags.includes(f) || 
                          (f === 'eco-packaging' && r.eco));
    return matchesSearch && matchesFilters;
  });

  const addToCart = (restaurant, item) => {
    setCart([...cart, { ...item, restaurantName: restaurant.name, restaurantId: restaurant.id }]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = 2.99;
  const serviceFee = 1.99;
  const total = cartTotal + deliveryFee + serviceFee;

  const placeOrder = () => {
    if (cart.length === 0) return;
    
    setOrderPlaced(true);
    setOrderTracking({
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      restaurant: cart[0].restaurantName,
      items: cart.length,
      total: total,
      status: 'preparing',
      progress: 25,
      eta: '25-30 min',
      courier: { name: 'Sarah K.', rating: 4.9 }
    });
    setCart([]);
    setTimeout(() => setView('tracking'), 1500);
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const toggleFilter = (filterId) => {
    setActiveFilters(prev =>
      prev.includes(filterId) ? prev.filter(f => f !== filterId) : [...prev, filterId]
    );
  };

  // Views
  const HomeView = () => (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Sustainable Eating,</h1>
        <h2 className="text-2xl font-light mb-4">Delivered Fresh 🌱</h2>
        <p className="opacity-90 mb-6">Local restaurants with eco-friendly packaging</p>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search cuisines, restaurants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-800 font-medium shadow-lg"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition whitespace-nowrap font-medium"
        >
          <Filter size={16} />
          Filters {activeFilters.length > 0 && `(${activeFilters.length})`}
        </button>
        <button
          onClick={() => toggleFilter('eco-packaging')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition whitespace-nowrap font-medium ${
            activeFilters.includes('eco-packaging')
              ? 'bg-emerald-500 text-white'
              : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          <Leaf size={16} />
          Eco-Friendly
        </button>
        <button className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition whitespace-nowrap font-medium">
          <Clock size={16} className="inline mr-1" />
          Fast Delivery
        </button>
        <button className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition whitespace-nowrap font-medium">
          <Star size={16} className="inline mr-1" />
          Top Rated
        </button>
      </div>

      {/* Filter Modal */}
      {showFilters && (
        <div className="bg-white rounded-2xl shadow-xl p-6 space-y-4 border-2 border-emerald-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Dietary Filters</h3>
            <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 rounded-full">
              <X size={20} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {DIET_FILTERS.map(filter => (
              <button
                key={filter.id}
                onClick={() => toggleFilter(filter.id)}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition ${
                  activeFilters.includes(filter.id)
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <filter.icon size={20} className={activeFilters.includes(filter.id) ? 'text-emerald-600' : 'text-gray-400'} />
                <span className="font-medium">{filter.label}</span>
                {activeFilters.includes(filter.id) && <Check size={16} className="ml-auto text-emerald-600" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Restaurants Grid */}
      <div>
        <h3 className="text-xl font-bold mb-4">
          {activeFilters.length > 0 || searchQuery ? 'Matching Restaurants' : 'Popular Near You'}
        </h3>
        <div className="grid gap-4">
          {filteredRestaurants.map(restaurant => (
            <div
              key={restaurant.id}
              onClick={() => {
                setSelectedRestaurant(restaurant);
                setView('restaurant');
              }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden"
            >
              <div className="relative h-48">
                <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
                {restaurant.eco && (
                  <div className="absolute top-3 left-3 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Leaf size={14} />
                    Eco-Friendly
                  </div>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(restaurant.id);
                  }}
                  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition"
                >
                  <Heart
                    size={20}
                    className={favorites.includes(restaurant.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                  />
                </button>
              </div>
              <div className="p-4">
                <h4 className="text-lg font-bold mb-1">{restaurant.name}</h4>
                <p className="text-gray-600 text-sm mb-3">{restaurant.cuisine}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-medium">
                      <Star size={16} className="fill-yellow-400 text-yellow-400" />
                      {restaurant.rating}
                    </span>
                    <span className="flex items-center gap-1 text-gray-600">
                      <Clock size={16} />
                      {restaurant.deliveryTime} min
                    </span>
                    <span className="flex items-center gap-1 text-gray-600">
                      <MapPin size={16} />
                      {restaurant.distance}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const RestaurantView = () => (
    <div className="space-y-6">
      <button
        onClick={() => setView('home')}
        className="flex items-center gap-2 text-emerald-600 font-medium hover:underline"
      >
        ← Back to restaurants
      </button>

      {/* Restaurant Header */}
      <div className="relative h-64 rounded-3xl overflow-hidden">
        <img src={selectedRestaurant.image} alt={selectedRestaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h2 className="text-3xl font-bold mb-2">{selectedRestaurant.name}</h2>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              {selectedRestaurant.rating}
            </span>
            <span>{selectedRestaurant.cuisine}</span>
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {selectedRestaurant.deliveryTime} min
            </span>
          </div>
        </div>
        {selectedRestaurant.eco && (
          <div className="absolute top-6 right-6 bg-emerald-500 text-white px-4 py-2 rounded-full font-medium flex items-center gap-2">
            <Leaf size={16} />
            Eco-Friendly Packaging
          </div>
        )}
      </div>

      {/* Menu */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Menu</h3>
        <div className="space-y-3">
          {selectedRestaurant.menu.map(item => (
            <div key={item.id} className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h4 className="text-lg font-bold mb-1">{item.name}</h4>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>{item.calories} cal</span>
                    <span>{item.protein}g protein</span>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="text-xl font-bold text-emerald-600 mb-2">${item.price}</p>
                  <button
                    onClick={() => addToCart(selectedRestaurant, item)}
                    className="bg-emerald-500 text-white px-6 py-2 rounded-full font-medium hover:bg-emerald-600 transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CartView = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Your Cart</h2>
      
      {cart.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">Your cart is empty</p>
          <button
            onClick={() => setView('home')}
            className="mt-4 text-emerald-600 font-medium hover:underline"
          >
            Browse restaurants
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {cart.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-4 shadow-md flex justify-between items-center">
                <div>
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.restaurantName}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-emerald-600">${item.price}</span>
                  <button
                    onClick={() => removeFromCart(index)}
                    className="text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md space-y-3">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Service Fee</span>
              <span>${serviceFee.toFixed(2)}</span>
            </div>
            <div className="border-t-2 pt-3 flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-emerald-600">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={placeOrder}
            className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-600 transition shadow-lg"
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );

  const TrackingView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Order #{orderTracking.id}</h2>
        <p className="opacity-90">ETA: {orderTracking.eta}</p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="font-medium capitalize">{orderTracking.status.replace('-', ' ')}</span>
            <span className="text-emerald-600 font-bold">{orderTracking.progress}%</span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${orderTracking.progress}%` }}
            />
          </div>
        </div>

        {/* Status Steps */}
        <div className="space-y-4">
          <div className={`flex items-center gap-4 ${orderTracking.progress >= 25 ? 'text-emerald-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${orderTracking.progress >= 25 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>
              <Package size={20} />
            </div>
            <div>
              <p className="font-bold">Order Confirmed</p>
              <p className="text-sm text-gray-600">Restaurant is preparing your food</p>
            </div>
          </div>

          <div className={`flex items-center gap-4 ${orderTracking.progress >= 50 ? 'text-emerald-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${orderTracking.progress >= 50 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>
              <MapPin size={20} />
            </div>
            <div>
              <p className="font-bold">Picked Up</p>
              <p className="text-sm text-gray-600">Courier has your order</p>
            </div>
          </div>

          <div className={`flex items-center gap-4 ${orderTracking.progress >= 75 ? 'text-emerald-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${orderTracking.progress >= 75 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>
              <ChevronRight size={20} />
            </div>
            <div>
              <p className="font-bold">On the Way</p>
              <p className="text-sm text-gray-600">Almost there!</p>
            </div>
          </div>

          <div className={`flex items-center gap-4 ${orderTracking.progress === 100 ? 'text-emerald-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${orderTracking.progress === 100 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>
              <Check size={20} />
            </div>
            <div>
              <p className="font-bold">Delivered</p>
              <p className="text-sm text-gray-600">Enjoy your meal!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Courier Info */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h3 className="font-bold mb-3">Your Courier</h3>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
            {orderTracking.courier.name.charAt(0)}
          </div>
          <div>
            <p className="font-bold">{orderTracking.courier.name}</p>
            <div className="flex items-center gap-1 text-sm">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <span>{orderTracking.courier.rating}</span>
            </div>
          </div>
        </div>
      </div>

      {orderTracking.status === 'delivered' && (
        <button
          onClick={() => {
            setView('home');
            setOrderTracking(null);
            setOrderPlaced(false);
          }}
          className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-bold hover:bg-emerald-600 transition"
        >
          Order Again
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto p-4 pb-24">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center">
              <Leaf className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">EcoEat</h1>
              <p className="text-sm text-gray-600 flex items-center gap-1">
                <MapPin size={14} />
                Agadir, Morocco
              </p>
            </div>
          </div>
          <button className="p-3 hover:bg-gray-100 rounded-full transition">
            <User size={24} />
          </button>
        </div>

        {/* Main Content */}
        {view === 'home' && <HomeView />}
        {view === 'restaurant' && <RestaurantView />}
        {view === 'cart' && <CartView />}
        {view === 'tracking' && <TrackingView />}

        {/* Order Success Modal */}
        {orderPlaced && view !== 'tracking' && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-sm text-center">
              <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Order Placed!</h3>
              <p className="text-gray-600 mb-4">Your delicious meal is being prepared</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-3 flex justify-around">
          <button
            onClick={() => setView('home')}
            className={`flex flex-col items-center gap-1 p-2 ${view === 'home' ? 'text-emerald-600' : 'text-gray-400'}`}
          >
            <Home size={24} />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button
            onClick={() => setView('cart')}
            className={`flex flex-col items-center gap-1 p-2 relative ${view === 'cart' ? 'text-emerald-600' : 'text-gray-400'}`}
          >
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
            <span className="text-xs font-medium">Cart</span>
          </button>
          <button
            onClick={() => orderTracking && setView('tracking')}
            className={`flex flex-col items-center gap-1 p-2 ${view === 'tracking' ? 'text-emerald-600' : 'text-gray-400'}`}
          >
            <MapPin size={24} />
            <span className="text-xs font-medium">Track</span>
          </button>
          <button
            className="flex flex-col items-center gap-1 p-2 text-gray-400"
          >
            <User size={24} />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

