import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useCart } from "../../hooks/useCart";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Services/FirebaseConfig";

const MenuItems = () => {
  const { addToCart } = useCart();
  const [dishes, setDishes] = useState([]);

  // Fetch dishes dynamically from Firestore
  const fetchDishes = async () => {
    try {
      const snapshot = await getDocs(collection(db, "dishes"));
      const dishesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setDishes(dishesData);
    } catch (error) {
      console.error("Error fetching dishes:", error);
    }
  };

  useEffect(() => {
    fetchDishes();
  }, []);

  const handleAdd = (dish) => {
    addToCart(dish);
    toast.success(`${dish.name} added to cart 🛒`);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
          Popular Dishes
        </h2>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="menu-card group bg-white rounded-2xl cursor-pointer overflow-hidden border border-gray-100 shadow-md"
            >
              <div className="relative overflow-hidden">
                <img
                  src={dish.image} // Firestore field
                  alt={dish.name}
                  className="menu-image h-52 w-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
                  {dish.name}
                </h3>

                <p className="text-md text-gray-500 mt-1">${dish.price}</p>

                <button
                  onClick={() => handleAdd(dish)}
                  className="menu-btn mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium cursor-pointer shadow-md hover:opacity-90 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuItems;