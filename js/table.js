import { getInventory } from "./api.js";

export async function tableData() {
  const tbody = document.getElementById("tableAnggota");
  const data = await getInventory();

  tbody.innerHTML = "";

  data.forEach((item, index) => {
    tbody.innerHTML += `
        <tr class="border-b-2 hover:bg-gray-50 capitalize">
            <td class="px-6 py-4 text-sm text-gray-900">${index + 1}</td>
            <td class="px-6 py-4 text-sm text-gray-900">${item.name}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${item.idProduct}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${item.stock}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${item.price}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${item.type}</td>
            <td class="px-6 py-4 text-sm flex gap-3 items-center">
                <i class="bi bi-pencil btnUpdate text-gray-600 cursor-pointer" data-id="${item.id}"
                                                                                 data-name="${item.name}"                                   
                                                                                 data-idProduct="${item.idProduct}"
                                                                                 data-stock="${item.stock}"
                                                                                 data-price="${item.price}"
                                                                                 dataa-type="${item.type}"
                ></i>
                <i class="bi bi-trash text-gray-600 cursor-pointer" data-id="${item.id}"></i>
            </td>
        </tr>
        `;
  });
}
