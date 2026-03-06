import { tableData } from "./table.js";
import {
  addInventory,
  getInventory,
  updateInventory,
  deleteInventory,
} from "./api.js";

export function crudJs() {
  let currentId = null;
  let currentDeletedId = null;
  function addinven() {
    const form = document.getElementById("formAnggota");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const addData = {
        name: document.getElementById("name").value,
        idProduct: document.getElementById("idProduct").value,
        stock: Number(document.getElementById("stock").value),
        price: Number(document.getElementById("price").value),
        type: document.getElementById("type").value,
      };

      await addInventory(addData);
      tableData();
      form.reset();
    });
  }

  // edit
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btnUpdate")) {
      currentId = e.target.dataset.id;

      document.getElementById("upd_name").value = e.target.dataset.name;
      document.getElementById("upd_idProduct").value =
        e.target.dataset.idProduct;
      document.getElementById("upd_stock").value = e.target.dataset.stock;
      document.getElementById("upd_price").value = e.target.dataset.price;
      document.getElementById("upd_type").value = e.target.dataset.type;

      updateModal.classList.remove("hidden");
      updateModal.classList.add("flex");

      console.log("edit id:", currentId);
    }
  });

  function updateInven(id) {
    const updateData = {
      name: document.getElementById("upd_name").value,
      idProduct: document.getElementById("upd_idProduct").value,
      stock: Number(document.getElementById("upd_stock").value),
      price: Number(document.getElementById("upd_price").value),
      type: document.getElementById("upd_type").value,
    };
    updateInventory(id, updateData).then(() => {
      tableData();
    });
  }
  const formUpd = document.getElementById("formUpdate");

  formUpd.addEventListener("submit", (e) => {
    e.preventDefault();
    updateInven(currentId);
  });

  // delete
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btnDelete")) {
      currentDeletedId = e.target.dataset.id;

      deleteModal.classList.remove("hidden");
      deleteModal.classList.add("flex");

      console.log("delete id:", id);
    }
  });

  const formDelete = document.getElementById("formDelete");

  formDelete.addEventListener("submit", async (e) => {
    e.preventDefault();

    await deleteInventory(currentDeletedId);
    deleteModal.classList.add("hidden");

    tableData();
  });

  addinven();
}
