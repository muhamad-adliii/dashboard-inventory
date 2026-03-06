export function uiJs() {
  const menu = document.getElementById("menu");
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.getElementById("main-content");
  const overlay = document.getElementById("overlay");
  const sidebarTexts = document.querySelectorAll(".sidebar-text");
  const sunButton = document.getElementById("sun");
  const moonButton = document.getElementById("moon");
  const setting = document.getElementById("setting");
  const theme = document.getElementById("theme");
  const themeICon = document.getElementById("themeIcon");
  const themeToogle = document.getElementById("themeToggle");
  const profileBtn = document.getElementById("profileBtn");
  const profileMenu = document.getElementById("profileMenu");
  const buttonAdd = document.getElementById("buttonAdd");
  const addModal = document.getElementById("addMoodal");
  const closeAdd = document.getElementById("closeModal");
  const updateModal = document.getElementById("updateModal");
  const closeUpdate = document.getElementById("closeModalUpdate");
  const deleteModal = document.getElementById("deleteModal");
  const closeDelete = document.getElementById("closeDelete");

  let isCollapsed = false;

  menu.addEventListener("click", () => {
    // MOBILE
    if (window.innerWidth < 768) {
      sidebar.classList.toggle("-translate-x-full");
      overlay.classList.toggle("hidden");
      return;
    }

    // DESKTOP COLLAPSE
    isCollapsed = !isCollapsed;

    if (isCollapsed) {
      sidebar.classList.remove("w-64");
      sidebar.classList.add("w-20");

      sidebarTexts.forEach((text) => text.classList.add("hidden"));
    } else {
      sidebar.classList.remove("w-20");
      sidebar.classList.add("w-64");

      sidebarTexts.forEach((text) => text.classList.remove("hidden"));
    }
  });

  overlay.addEventListener("click", () => {
    sidebar.classList.add("-translate-x-full");
    overlay.classList.add("hidden");
  });

  // theme
  setting.addEventListener("click", () => {
    theme.classList.toggle("hidden");
  });

  themeToogle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");

    if (isDark) {
      themeICon.classList.remove("bi-brightness-high");
      themeICon.classList.add("bi-moon");
    } else {
      themeICon.classList.remove("bi-moon");
      themeICon.classList.add("bi-brightness-high");
    }
  });

  // dropdown profile
  profileBtn.addEventListener("click", () => {
    profileMenu.classList.toggle("hidden");
  });

  // pop up add

  buttonAdd.addEventListener("click", () => {
    addModal.classList.remove("hidden");
    addModal.classList.add("flex");
  });

  closeAdd.addEventListener("click", () => {
    addModal.classList.add("hidden");
    addModal.classList.remove("flex");
  });

  addModal.addEventListener("click", (e) => {
    if (e.target === addModal) {
      addModal.classList.add("hidden");
      addModal.classList.remove("flex");
    }
  });
  // pop up update

  closeUpdate.addEventListener("click", () => {
    updateModal.classList.add("hidden");
    updateModal.classList.remove("flex");
  });

  updateModal.addEventListener("click", (e) => {
    if (e.target === updateModal) {
      updateModal.classList.add("hidden");
      updateModal.classList.remove("flex");
    }
  });

  // delete
  closeDelete.addEventListener("click", () => {
    deleteModal.classList.add("hidden");
    deleteModal.classList.remove("flex");
  });

  deleteModal.addEventListener("click", (e) => {
    if (e.target === deleteModal) {
      deleteModal.classList.add("hidden");
      deleteModal.classList.remove("flex")
    }
  });
}
