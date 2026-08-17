import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Category() {
  const navigate = useNavigate();

  const categories = [
    "Action",
    "Drama",
    "Romance",
    "Thriller",
    "Horror",
    "Comedy",
    "Fantasy",
    "Music",
    "Documentary",
  ];

  const [selectedCategories, setSelectedCategories] = useState([]);

  function handleCategoryClick(category) {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter(
          (item) => item !== category
        )
      );
    } else {
      setSelectedCategories([
        ...selectedCategories,
        category,
      ]);
    }
  }

  function handleNext() {
    if (selectedCategories.length < 3) {
      alert("Please select at least 3 categories.");
      return;
    }

    localStorage.setItem(
      "categories",
      JSON.stringify(selectedCategories)
    );

    alert("Categories saved successfully!");

    // We will change this to /home
    // when we create the Home page.
  }

  return (
    <div className="category-page">

      <h1>Super app</h1>

      <h2>Choose your entertainment category</h2>

      <p>Select at least 3 categories</p>

      <div className="category-container">

        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategories.includes(category)
                ? "category selected"
                : "category"
            }
            onClick={() => handleCategoryClick(category)}
          >
            {category}

            {selectedCategories.includes(category) && (
              <span className="close">
                ×
              </span>
            )}
          </button>
        ))}

      </div>

      <p>
        Selected: {selectedCategories.length}
      </p>

      <button
        className="next-button"
        onClick={handleNext}
      >
        Next
      </button>

    </div>
  );
}

export default Category;