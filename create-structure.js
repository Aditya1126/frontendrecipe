// create-structure.js
const fs = require("fs");
const path = require("path");

// Folder structure definition
const folders = [
  "public",
  "src/components/atoms/Button",
  "src/components/atoms/Input",
  "src/components/atoms/Badge",
  "src/components/atoms/Spinner",
  "src/components/atoms/LazyImage",
  "src/components/molecules/SearchBar",
  "src/components/molecules/RecipeCard",
  "src/components/molecules/FilterDropdown",
  "src/components/molecules/SortDropdown",
  "src/components/organisms/Header",
  "src/components/organisms/RecipeGrid",
  "src/components/organisms/SearchSection",
  "src/components/organisms/RecipeDetail",
  "src/components/templates/MainLayout",
  "src/components/templates/AuthLayout",
  "src/components/pages/HomePage",
  "src/components/pages/RecipeDetailPage",
  "src/components/pages/LoginPage",
  "src/components/pages/RegisterPage",
  "src/context",
  "src/services",
  "src/utils",
  "src/hooks",
  "src/routes",
  "src/styles",
];

// Files to create
const files = [
  "public/index.html",
  "public/manifest.json",
  "public/robots.txt",
  "src/App.jsx",
  "src/App.css",
  "src/App.test.jsx",
  "src/index.js",
  "src/components/atoms/Button/Button.jsx",
  "src/components/atoms/Button/Button.module.css",
  "src/components/atoms/Button/Button.test.jsx",
  "src/components/atoms/Input/Input.jsx",
  "src/components/atoms/Input/Input.module.css",
  "src/components/atoms/Input/Input.test.jsx",
  "src/components/atoms/Badge/Badge.jsx",
  "src/components/atoms/Badge/Badge.module.css",
  "src/components/atoms/Spinner/Spinner.jsx",
  "src/components/atoms/Spinner/Spinner.module.css",
  "src/components/atoms/LazyImage/LazyImage.jsx",
  "src/components/atoms/LazyImage/LazyImage.test.jsx",
  "src/components/molecules/SearchBar/SearchBar.jsx",
  "src/components/molecules/SearchBar/SearchBar.module.css",
  "src/components/molecules/SearchBar/SearchBar.test.jsx",
  "src/components/molecules/RecipeCard/RecipeCard.jsx",
  "src/components/molecules/RecipeCard/RecipeCard.module.css",
  "src/components/molecules/RecipeCard/RecipeCard.test.jsx",
  "src/components/molecules/FilterDropdown/FilterDropdown.jsx",
  "src/components/molecules/FilterDropdown/FilterDropdown.module.css",
  "src/components/molecules/SortDropdown/SortDropdown.jsx",
  "src/components/molecules/SortDropdown/SortDropdown.module.css",
  "src/components/organisms/Header/Header.jsx",
  "src/components/organisms/Header/Header.module.css",
  "src/components/organisms/Header/Header.test.jsx",
  "src/components/organisms/RecipeGrid/RecipeGrid.jsx",
  "src/components/organisms/RecipeGrid/RecipeGrid.module.css",
  "src/components/organisms/RecipeGrid/RecipeGrid.test.jsx",
  "src/components/organisms/SearchSection/SearchSection.jsx",
  "src/components/organisms/SearchSection/SearchSection.module.css",
  "src/components/organisms/RecipeDetail/RecipeDetail.jsx",
  "src/components/organisms/RecipeDetail/RecipeDetail.module.css",
  "src/components/templates/MainLayout/MainLayout.jsx",
  "src/components/templates/MainLayout/MainLayout.module.css",
  "src/components/templates/AuthLayout/AuthLayout.jsx",
  "src/components/pages/HomePage/HomePage.jsx",
  "src/components/pages/HomePage/HomePage.module.css",
  "src/components/pages/HomePage/HomePage.test.jsx",
  "src/components/pages/RecipeDetailPage/RecipeDetailPage.jsx",
  "src/components/pages/RecipeDetailPage/RecipeDetailPage.module.css",
  "src/components/pages/LoginPage/LoginPage.jsx",
  "src/components/pages/LoginPage/LoginPage.module.css",
  "src/components/pages/RegisterPage/RegisterPage.jsx",
  "src/components/pages/RegisterPage/RegisterPage.module.css",
  "src/context/AuthContext.jsx",
  "src/context/RecipeContext.jsx",
  "src/services/api.js",
  "src/services/authService.js",
  "src/services/recipeService.js",
  "src/services/errorHandler.js",
  "src/utils/constants.js",
  "src/utils/validators.js",
  "src/utils/helpers.js",
  "src/hooks/useAuth.js",
  "src/hooks/useRecipes.js",
  "src/hooks/useIntersectionObserver.js",
  "src/hooks/useDebounce.js",
  "src/routes/AppRoutes.jsx",
  "src/routes/PrivateRoute.jsx",
  "src/styles/variables.css",
  "src/styles/global.css",
  "src/styles/breakpoints.css",
  ".env",
  ".env.example",
  ".gitignore",
  "package.json",
  "README.md",
];

// Create folders
folders.forEach((dir) => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log("📁 Created folder:", dir);
  }
});

// Create empty files
files.forEach((file) => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "");
    console.log("📄 Created file:", file);
  }
});

console.log("\n✅ Folder structure created successfully!");
