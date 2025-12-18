// js/list.js

const container = document.getElementById("equipment-list");

container.innerHTML = `
  <div class="card">
    <div class="card-header">
      <strong>Equipment Overview & History</strong>
    </div>
    <div class="card-body">

      <!-- Filters -->
      <div class="row g-2 mb-3" id="filters"></div>

      <!-- Table -->
      <div class="table-responsive" id="tableWrapper"></div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mt-3" id="pagination"></div>

    </div>
  </div>
`;
document.getElementById("filters").innerHTML = `
  <div class="col-md-3">
    <input type="date" id="startDate" class="form-control" placeholder="Start Date">
  </div>

  <div class="col-md-3">
    <input type="date" id="endDate" class="form-control" placeholder="End Date">
  </div>

  <div class="col-md-2">
    <select id="itemTypeFilter" class="form-select">
      <option value="">All Items</option>
      <option>Boots</option>
      <option>Helmet</option>
      <option>Vest</option>
    </select>
  </div>

  <div class="col-md-2">
    <input type="text" id="searchInput" class="form-control" placeholder="Search...">
  </div>

  <div class="col-md-2">
    <div class="form-check">
      <input class="form-check-input status-filter" type="checkbox" value="Returned" checked>
      <label class="form-check-label">Returned</label>
    </div>
    <div class="form-check">
      <input class="form-check-input status-filter" type="checkbox" value="Pending" checked>
      <label class="form-check-label">Pending</label>
    </div>
    <div class="form-check">
      <input class="form-check-input status-filter" type="checkbox" value="Overdue" checked>
      <label class="form-check-label">Overdue</label>
    </div>
  </div>
`;
function isMobile() {
  return window.innerWidth < 768;
}

const tableWrapper = document.getElementById("tableWrapper");

tableWrapper.innerHTML = `
  <div class="text-center py-4">
    <div class="spinner-border" role="status"></div>
  </div>
`;
let rawData = [];
let filteredData = [];

fetchEquipmentHistory().then(data => {
  rawData = data;
  filteredData = [...rawData];
  renderTable();
});
let sortField = null;
let sortDirection = "asc";

// function renderTable() {
//   if (filteredData.length === 0) {
//     tableWrapper.innerHTML = `
//       <div class="alert alert-info">No data found.</div>
//     `;
//     return;
//   }

//   tableWrapper.innerHTML = `
//     <table class="table table-hover">
//       <thead class="table-light sticky-top">
//        <tr>
//   <th onclick="sortBy('employeeId')">Employee ID</th>
//   <th onclick="sortBy('startDate')">Date</th>
//   <th onclick="sortBy('itemName')">Item</th>
//   <th>Status</th>
//   <th onclick="sortBy('returnDate')">Return Date</th>
// </tr>

//       </thead>
//       <tbody>
//         ${filteredData.map(renderRow).join("")}
//       </tbody>
//     </table>
//   `;
// }
function renderRow(row) {
  const badgeClass =
    row.status === "Returned" ? "success" :
    row.status === "Pending" ? "warning" :
    "danger";

return `
  <tr>
    <td>${row.employeeId}</td>
    <td>${row.startDate}</td>
    <td>${row.itemName}</td>
    <td>
      <span class="badge bg-${badgeClass}">
        ${row.status}
      </span>
    </td>
    <td>${row.returnDate || "-"}</td>
  </tr>
`;


}
function applyFilters() {
  currentPage = 1;

  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;
  const type = document.getElementById("itemTypeFilter").value;
  const search = document.getElementById("searchInput").value.toLowerCase();

  const statuses = Array.from(
    document.querySelectorAll(".status-filter:checked")
  ).map(cb => cb.value);

  filteredData = rawData.filter(row => {
    if (start && row.startDate < start) return false;
    if (end && row.startDate > end) return false;
    if (type && !row.itemName.includes(type)) return false;
    if (!statuses.includes(row.status)) return false;
  if (
  search &&
  !row.employeeName.toLowerCase().includes(search) &&
  !row.employeeId.toLowerCase().includes(search) &&
  !row.itemId.toLowerCase().includes(search)
) return false;

    return true;
  });

  renderTable();
}

document.querySelectorAll(
  "#startDate, #endDate, #itemTypeFilter, #searchInput, .status-filter"
).forEach(el => el.addEventListener("input", applyFilters));
function sortBy(field) {
  sortDirection = sortField === field && sortDirection === "asc" ? "desc" : "asc";
  sortField = field;

  filteredData.sort((a, b) => {
    if (a[field] > b[field]) return sortDirection === "asc" ? 1 : -1;
    if (a[field] < b[field]) return sortDirection === "asc" ? -1 : 1;
    return 0;
  });

  renderTable();
}
let currentPage = 1;
let pageSize = 10;

const paginationEl = document.getElementById("pagination");

function renderPaginationControls(totalItems) {
  const totalPages = Math.ceil(totalItems / pageSize);

  paginationEl.innerHTML = `
  <div>
    <label class="me-2">Rows per page:</label>
    <select id="pageSizeSelect" class="form-select d-inline-block w-auto">
      <option ${pageSize === 10 ? "selected" : ""}>10</option>
      <option ${pageSize === 25 ? "selected" : ""}>25</option>
      <option ${pageSize === 50 ? "selected" : ""}>50</option>
    </select>
  </div>

  <div>
    <button id="prevPageBtn" class="btn btn-sm btn-outline-secondary"
      ${currentPage === 1 ? "disabled" : ""}>
      Prev
    </button>

    <span class="mx-2">
      Page ${currentPage} of ${totalPages || 1}
    </span>

    <button id="nextPageBtn" class="btn btn-sm btn-outline-secondary"
      ${currentPage === totalPages ? "disabled" : ""}>
      Next
    </button>
  </div>
`;
document.getElementById("prevPageBtn")?.addEventListener("click", () => {
  changePage(-1);
});

document.getElementById("nextPageBtn")?.addEventListener("click", () => {
  changePage(1);
});
function changePage(direction) {
  const totalPages = Math.ceil(filteredData.length / pageSize);

  currentPage = Math.min(
    Math.max(1, currentPage + direction),
    totalPages
  );

  renderTable();
}


document.getElementById("pageSizeSelect").addEventListener("change", e => {
  pageSize = Number(e.target.value);
  currentPage = 1;
  renderTable();
});


  document
    .getElementById("pageSizeSelect")
    .addEventListener("change", e => {
      pageSize = Number(e.target.value);
      currentPage = 1;
      renderTable();
    });
}
function getPaginatedData(data) {
  const start = (currentPage - 1) * pageSize;
  return data.slice(start, start + pageSize);
}
function renderTable() {
  if (filteredData.length === 0) {
    tableWrapper.innerHTML = `
      <div class="alert alert-info">No data found.</div>
    `;
    paginationEl.innerHTML = "";
    return;
  }

  const paginated = getPaginatedData(filteredData);

  // Mobile view
  if (isMobile()) {
    tableWrapper.innerHTML = paginated.map(row => `
      <div class="card mb-2">
        <div class="card-body">
          <h6>${row.itemName}</h6>
<p class="mb-1"><strong>Employee:</strong> ${row.employeeId}</p>
          <p class="mb-1"><strong>Date:</strong> ${row.startDate}</p>
          <p class="mb-1"><strong>Status:</strong> ${row.status}</p>
          <p class="mb-0"><strong>Return:</strong> ${row.returnDate || "-"}</p>
        </div>
      </div>
    `).join("");

    renderPaginationControls(filteredData.length);
    return;
  }

  // Desktop table
tableWrapper.innerHTML = `
  <div class="table-scroll">
    <table class="table table-hover mb-0">
      <thead>
        <tr>
        <th onclick="sortBy('employeeId')">Employee ID</th>
          <th onclick="sortBy('startDate')">Date</th>
          <th onclick="sortBy('itemName')">Item</th>
          <th>Status</th>
          <th onclick="sortBy('returnDate')">Return Date</th>
        </tr>
      </thead>
      <tbody>
        ${paginated.map(renderRow).join("")}
      </tbody>
    </table>
  </div>
`;


  renderPaginationControls(filteredData.length);
}



//Pagination//
