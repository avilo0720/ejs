import DashboardUi from "./Dashboard.js";
import InventoryUi from "./InventoryView.js";
import CategoryUi from "./categoryView.js";
import ForecastingUi from "./ForecastingView.js";

// --------------------------  Sidebar-Menu  ---------------------------------
const menuToggle = document.querySelector(".menu-toggle");
const sideBarOnToggle = document.querySelector(".sideBar-ontoggle");
const sideBarBackdrop = document.querySelector(".sideBar-ontoggle-backdrop");

// -------------------------- Search Bar -------------------------------------
const searchBar = document.querySelector(".searchBarInput");

document.addEventListener("DOMContentLoaded", () => {
  const app = new App();
  app.addEventListeners();

  CategoryUi.updateCategoryOptions();

  // Initialize the specific page based on what exists in the DOM
  if (document.querySelector(".dashboardUi")) {
    DashboardUi.setApp();
  } else if (document.querySelector(".inventory-app")) {
    InventoryUi.setApp();
  } else if (document.querySelector(".categoryUi")) {
    CategoryUi.setApp();
  } else if (document.querySelector(".forecastUi")) {
    ForecastingUi.setApp();
  }
});

class App {
  addEventListeners() {
    if (menuToggle) {
      menuToggle.addEventListener("click", () => {
        this.menuToggleLogic();
      });
    }
    
    if (sideBarBackdrop) {
      sideBarBackdrop.addEventListener("click", () => {
        this.hideMenu();
      });
    }

    if (searchBar) {
      searchBar.addEventListener("input", () => {
        this.searchInputLogic();
      });
    }
  }

  searchInputLogic() {
    if (document.querySelector(".inventory-app")) {
      InventoryUi.seachLogic(searchBar.value);
    } else {
      // If we try to search from another page, ideally we'd redirect to /inventory?q=...
      // For now, since everything is MPA, we just let it be or redirect to inventory
      window.location.href = `/inventory`;
    }
  }

  menuToggleLogic(event) {
    sideBarOnToggle.classList.remove("--hidden");
    sideBarBackdrop.classList.remove("--hidden");
  }

  hideMenu() {
    sideBarOnToggle.classList.add("--hidden");
    sideBarBackdrop.classList.add("--hidden");
  }
}
