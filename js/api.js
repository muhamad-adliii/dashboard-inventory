const API = "http://localhost:4000/inventory";

export async function getInventory() {
  const response = await fetch(API);
  return await response.json();
}

export async function addInventory(data) {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}

export async function updateInventory(id, data) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function deleteInventory(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
}
