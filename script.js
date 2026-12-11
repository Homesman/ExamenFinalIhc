document.addEventListener("DOMContentLoaded", () => {
  const landingView = document.getElementById("landing-view");
  const appShell = document.getElementById("app-shell");
  const sidebar = document.getElementById("sidebar");
  const menuToggleBtn = document.getElementById("menu-toggle-btn");
  const brandHomeBtn = document.getElementById("brand-home-btn");
  const backToLandingBtn = document.getElementById("back-to-landing-btn");

  const viewPreferencias = document.getElementById("view-preferencias");
  const viewActividadesGrid = document.getElementById("view-actividades-grid");
  const viewRestricciones = document.getElementById("view-restricciones");
  const viewGeneral = document.getElementById("view-general");

  const generalViewTitle = document.getElementById("general-view-title");
  const generalViewText = document.getElementById("general-view-text");

  const segmentButtons = document.querySelectorAll(".segment-btn");
  const topNavButtons = document.querySelectorAll("[data-top-nav]");
  const sidebarButtons = document.querySelectorAll("[data-sidebar-section]");
  const gearPrefsBtn = document.getElementById("gear-prefs-btn");

  const inputNombre = document.getElementById("input-nombre");
  const inputApellido = document.getElementById("input-apellido");
  const sidebarUsername = document.getElementById("sidebar-username");

  const sliderContraste = document.getElementById("slider-contraste");
  const sliderFuente = document.getElementById("slider-fuente");
  const valorContraste = document.getElementById("valor-contraste");
  const valorFuente = document.getElementById("valor-fuente");

  const searchActivityInput = document.getElementById("search-activity-input");
  const filterActivityBtn = document.getElementById("filter-activity-btn");
  const activityCards = document.querySelectorAll(".activity-card");

  let currentSegment = "";

  function showOnlyView(targetView) {
    [viewPreferencias, viewActividadesGrid, viewRestricciones, viewGeneral].forEach((view) => {
      view.classList.add("is-hidden");
    });
    targetView.classList.remove("is-hidden");
  }

  function setActiveSidebar(sectionName) {
    sidebarButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.sidebarSection === sectionName);
    });
  }

  function enterAppWithSegment(segment) {
    currentSegment = segment;
    landingView.classList.add("is-hidden");
    appShell.classList.remove("is-hidden");

    if (segment === "adulto-mayor") {
      setActiveSidebar("");
      showOnlyView(viewPreferencias);
    } else if (segment === "buscador-turistico") {
      setActiveSidebar("actividades");
      showOnlyView(viewActividadesGrid);
    } else if (segment === "padre-familia") {
      setActiveSidebar("actividades");
      showOnlyView(viewRestricciones);
    }
  }

  segmentButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      enterAppWithSegment(btn.dataset.segment);
    });
  });

  backToLandingBtn.addEventListener("click", () => {
    appShell.classList.add("is-hidden");
    landingView.classList.remove("is-hidden");
    sidebar.classList.remove("is-open");
  });

  brandHomeBtn.addEventListener("click", () => {
    generalViewTitle.textContent = "Inicio";
    generalViewText.textContent = "Bienvenido a ExploraPeru.";
    setActiveSidebar("");
    showOnlyView(viewGeneral);
  });

  menuToggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("is-open");
  });

  topNavButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const section = btn.dataset.topNav;
      topNavButtons.forEach((nav) => nav.classList.remove("is-active"));
      btn.classList.add("is-active");

      if (section === "inicio") {
        generalViewTitle.textContent = "Inicio";
        generalViewText.textContent = "Explora destinos, actividades y servicios en todo el Peru.";
      } else if (section === "servicios") {
        generalViewTitle.textContent = "Servicios";
        generalViewText.textContent = "Guias locales, transporte turistico y asistencia en ruta.";
      } else if (section === "nosotros") {
        generalViewTitle.textContent = "Nosotros";
        generalViewText.textContent = "ExploraPeru conecta viajeros con experiencias seguras y memorables.";
      }
      showOnlyView(viewGeneral);
    });
  });

  sidebarButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const section = btn.dataset.sidebarSection;
      setActiveSidebar(section);
      sidebar.classList.remove("is-open");

      if (section === "actividades") {
        if (currentSegment === "padre-familia") {
          showOnlyView(viewRestricciones);
        } else {
          showOnlyView(viewActividadesGrid);
        }
      } else if (section === "destinos") {
        generalViewTitle.textContent = "Destinos";
        generalViewText.textContent = "Cusco, Arequipa, Huaraz, Lima y selva central.";
        showOnlyView(viewGeneral);
      } else if (section === "servicios") {
        generalViewTitle.textContent = "Servicios";
        generalViewText.textContent = "Servicios disponibles para tu recorrido en ExploraPeru.";
        showOnlyView(viewGeneral);
      }
    });
  });

  gearPrefsBtn.addEventListener("click", () => {
    setActiveSidebar("");
    sidebar.classList.remove("is-open");
    showOnlyView(viewPreferencias);
  });

  function updateUsernameDisplay() {
    const nombre = inputNombre.value.trim();
    const apellido = inputApellido.value.trim();
    const fullName = `${nombre} ${apellido}`.trim();
    sidebarUsername.textContent = fullName || "Usuario ExploraPeru";
  }

  inputNombre.addEventListener("input", updateUsernameDisplay);
  inputApellido.addEventListener("input", updateUsernameDisplay);

  sliderContraste.addEventListener("input", () => {
    const value = sliderContraste.value;
    document.documentElement.style.setProperty("--contrast-level", `${value}%`);
    valorContraste.textContent = `${value}%`;
  });

  sliderFuente.addEventListener("input", () => {
    const size = sliderFuente.value;
    document.documentElement.style.setProperty("--base-font-size", `${size}px`);
    valorFuente.textContent = `${size}px`;
  });

  function applyActivityFilter() {
    const term = searchActivityInput.value.trim().toLowerCase();
    activityCards.forEach((card) => {
      const activityName = (card.dataset.activity || "").toLowerCase();
      const matches = !term || activityName.includes(term);
      card.classList.toggle("is-hidden", !matches);
    });
  }

  filterActivityBtn.addEventListener("click", applyActivityFilter);
  searchActivityInput.addEventListener("input", applyActivityFilter);
});