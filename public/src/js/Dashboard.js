const mainApp = document.querySelector(".main");
import Storage from "./API.js";

class DashboardUi {
  setApp() {
    const qtyElem = document.querySelector('#dashboardProducts');
    const totalQtyElem = document.querySelector('#dashboardQty');
    const salesElem = document.querySelector('#dashboardSales');
    const catElem = document.querySelector('#dashboardCategories');

    if (qtyElem) qtyElem.textContent = this.calculateProducts();
    if (totalQtyElem) totalQtyElem.textContent = this.calculateQuantity();
    if (salesElem) salesElem.textContent = `$${this.calculatePrice()}`;
    if (catElem) catElem.textContent = this.totalCategories();
  }

  // Calculate the Quantity
  calculateQuantity() {
    const allProducts = Storage.getProducts();
    return allProducts
      .reduce((acc, product) => acc + product.quantity, 0)
      .toLocaleString();
  }

  // Calculate the Price
  calculatePrice() {
    const allProducts = Storage.getProducts();
    const totalPrice = allProducts.reduce(
      (acc, product) => acc + product.price,
      0
    );
    return totalPrice.toLocaleString();
  }

  // Calculate total categories
  totalCategories() {
    const allCategories = Storage.getCategories();
    const total = allCategories.length;
    return total.toLocaleString();
  }

  // Calculate total Products
  calculateProducts() {
    const allCategories = Storage.getProducts();
    return allCategories.length.toLocaleString();
  }
}

export default new DashboardUi();
