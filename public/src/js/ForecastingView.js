import Storage from "./API.js";

const mainApp = document.querySelector(".main");

class ForecastingUi {
  setApp() {
    this.forecastSectionHTML = document.querySelector(".forecast-section-table");
    if (this.forecastSectionHTML) {
      this.updateDom(Storage.getProducts());
    }
  }

  updateDom(allProducts) {
    let result = `
      <tr class="table__title">
        <td>Product</td>
        <td>Current Quantity</td>
        <td>Monthly Demand</td>
        <td>3 Months Need</td>
        <td>6 Months Need</td>
        <td>1 Year Need</td>
      </tr>    
    `;

    allProducts.forEach((product) => {
      result += this.createRowHTML(product);
    });

    this.forecastSectionHTML.innerHTML = result;
  }

  createRowHTML(product) {
    const demand = product.monthlyDemand || 0;
    const qty = product.quantity || 0;

    const need3m = Math.max(0, (demand * 3) - qty);
    const need6m = Math.max(0, (demand * 6) - qty);
    const need1y = Math.max(0, (demand * 12) - qty);

    return `
      <tr>
        <td style="font-weight: 500;">${product.title}</td>
        <td><span class="badge badge-neutral">${qty}</span></td>
        <td>${demand} / mo</td>
        <td>${need3m > 0 ? `<span class="badge badge-warning">+${need3m}</span>` : '<span class="badge badge-success">OK</span>'}</td>
        <td>${need6m > 0 ? `<span class="badge badge-danger">+${need6m}</span>` : '<span class="badge badge-success">OK</span>'}</td>
        <td>${need1y > 0 ? `<span class="badge badge-danger">+${need1y}</span>` : '<span class="badge badge-success">OK</span>'}</td>
      </tr>
    `;
  }
}

export default new ForecastingUi();
