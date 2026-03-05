export function tableData(data) {
  const tbody = document.querySelector("tbody");

  tbody.innerHTML = "";

  data.forEach((item, index) => {
    const row = `
    <tr class="border-b-2 hover:bg-gray-50 capitalize">
        <td class="px-6 py-4 text-sm text-gray-900">${index + 1}</td>
        <td class="px-6 py-4 text-sm text-gray-900">${item.name}</td>
        <td class="px-6 py-4 text-sm text-gray-600">${item.id}</td>
        <td class="px-6 py-4 text-sm text-gray-600">${item.stock}</td>
        <td class="px-6 py-4 text-sm text-gray-600">${item.price}</td>
        <td class="px-6 py-4 text-sm text-gray-600">${item.type}</td>
    </tr>
    `;
    tbody.innerHTML += row;
  });
}
