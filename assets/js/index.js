// ^ Write your JavaScript code here

const body = document.body;
const htmlTag = document.querySelector("html");
const themeBtn = document.querySelector("#theme-toggle-button");
const toggleButton = document.getElementById("settings-toggle");
const closeButton = document.getElementById("close-settings");
const sidebar = document.getElementById("settings-sidebar");
const allBtnsFilter = document.querySelectorAll(".portfolio-filter");
const all_items = document.querySelectorAll(".portfolio-item");
const fontBtns = document.querySelectorAll(".font-option");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("a.text-slate-600");

function setActiveLink() {
  let current = "hero-section";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.href.endsWith(`#${current}`));
  });
}
window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

themeBtn.addEventListener("click", () => {
  let theme;
  if (htmlTag.classList.contains("dark")) {
    htmlTag.classList.replace("dark", "light");
    theme = "light";
  } else {
    htmlTag.classList.replace("light", "dark");
    theme = "dark";
  }
  localStorage.setItem("theme", theme);
});

function toggleSidebar() {
  sidebar.classList.toggle("translate-x-full");
  sidebar.classList.toggle("translate-x-0");

  const isOpen = !sidebar.classList.contains("translate-x-full");

  toggleButton.setAttribute("aria-expanded", isOpen);
  sidebar.setAttribute("aria-hidden", !isOpen);
}

toggleButton.addEventListener("click", toggleSidebar);
closeButton.addEventListener("click", toggleSidebar);

fontBtns.forEach((btn) => {
  btn.onclick = () => {
    const font = btn.dataset.font;
    //  change font in body
    body.className = body.className.replace(/font-\w+/g, `font-${font}`);
    // save into local sotorage
    localStorage.setItem("selectedFont", font);

    fontBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  };
});

allBtnsFilter.forEach((btnFilter) => {
  btnFilter.addEventListener("click", () => {
    // remove class active and other classes from btns to select a spicific btn to add them into
    allBtnsFilter.forEach((btn) => {
      btn.classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",

        "text-white",
        "hover:shadow-lg",
        "hover:shadow-primary/50"
      );
      btn.classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "hover:bg-slate-100",
        "dark:hover:bg-slate-700",

        "border",
        "border-slate-300",
        "dark:border-slate-700"
      );
      btn.setAttribute("aria-pressed", "false");
    });
    // that is btn that active and i put the classes to make it active.
    btnFilter.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50"
    );
    btnFilter.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700"
    );
    btnFilter.setAttribute("aria-pressed", "true");

    const filterValue = btnFilter.getAttribute("data-filter");
    all_items.forEach((item) => {
      const category = item.getAttribute("data-category");
      if (filterValue === "all" || category === filterValue) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

//  when page is reloaded get values from local storage and put them
window.onload = () => {
  const fontSaved = localStorage.getItem("selectedFont") || "tajawal";
  body.className = body.className.replace(/font-\w+/g, `font-${fontSaved}`);
  document.querySelector(`[data-font="${fontSaved}"]`)?.classList.add("active");
  let = themeSaved = localStorage.getItem("theme");
  htmlTag.setAttribute("class", themeSaved);
};

// About form and validations

document.addEventListener("DOMContentLoaded", function () {
  const customSelects = document.querySelectorAll(".custom-select");

  customSelects.forEach((select) => {
    const selectedText = select.querySelector(".selected-text");
    const optionsContainer =
      select.parentElement.querySelector(".custom-options");
    const options = optionsContainer.querySelectorAll(".custom-option");
    const chevron = select.querySelector("i.fa-chevron-down");

    select.addEventListener("click", function (e) {
      e.stopPropagation();
      customSelects.forEach((otherSelect) => {
        if (otherSelect !== select) {
          otherSelect.setAttribute("aria-expanded", "false");
          otherSelect.parentElement
            .querySelector(".custom-options")
            .classList.add("hidden");
          otherSelect
            .querySelector("i.fa-chevron-down")
            .classList.remove("rotate-180");
        }
      });
      const isExpanded = select.getAttribute("aria-expanded") === "true";
      select.setAttribute("aria-expanded", !isExpanded);
      optionsContainer.classList.toggle("hidden");
      chevron.classList.toggle("rotate-180");
    });

    options.forEach((option) => {
      option.addEventListener("click", function () {
        selectedText.textContent = this.textContent.trim();
        selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
        selectedText.classList.add("text-slate-800", "dark:text-white");

        let hiddenInput = select.parentElement.querySelector(
          `input[name="${select.dataset.name}"]`
        );
        if (!hiddenInput) {
          hiddenInput = document.createElement("input");
          hiddenInput.type = "hidden";
          hiddenInput.name = select.dataset.name;
          select.parentElement.appendChild(hiddenInput);
        }
        hiddenInput.value = this.dataset.value;

        optionsContainer.classList.add("hidden");
        select.setAttribute("aria-expanded", "false");
        chevron.classList.remove("rotate-180");

        removeError(select.parentElement);
      });
    });
  });

  document.addEventListener("click", function () {
    customSelects.forEach((select) => {
      select.setAttribute("aria-expanded", "false");
      select.parentElement
        .querySelector(".custom-options")
        .classList.add("hidden");
      select.querySelector("i.fa-chevron-down").classList.remove("rotate-180");
    });
  });

  // Form Validation
  const form = document.querySelector("form");
  const inputs = {
    name: document.getElementById("full-name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    details: document.getElementById("project-details"),
    projectType: document.querySelector(
      '.custom-select[data-name="project-type"]'
    ),
    budget: document.querySelector('.custom-select[data-name="budget"]'),
  };

  // function to show the error message
  function showError(element, message) {
    removeError(element);
    const error = document.createElement("p");
    error.className = "text-red-600 text-sm mt-2";
    error.textContent = message;
    element.parentElement.appendChild(error);
    element.classList.add("border-red-500");
  }
  function removeError(element) {
    const error = element.parentElement.querySelector("p.text-red-600");
    if (error) error.remove();
    element.classList.remove("border-red-500");
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  form.addEventListener("submit", function (e) {
    let hasError = false;

    if (!inputs.name.value.trim()) {
      showError(inputs.name, "الاسم الكامل مطلوب");
      hasError = true;
    } else {
      removeError(inputs.name);
    }

    if (!inputs.email.value.trim()) {
      showError(inputs.email, "البريد الإلكتروني مطلوب");
      hasError = true;
    } else if (!validateEmail(inputs.email.value.trim())) {
      showError(inputs.email, "البريد الإلكتروني غير صالح");
      hasError = true;
    } else {
      removeError(inputs.email);
    }

    if (inputs.phone.value.trim()) {
      const phoneRe = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
      if (!phoneRe.test(inputs.phone.value.trim())) {
        showError(inputs.phone, "رقم الهاتف غير صالح");
        hasError = true;
      } else {
        removeError(inputs.phone);
      }
    } else {
      removeError(inputs.phone);
    }

    const projectTypeValue =
      inputs.projectType.querySelector('input[type="hidden"]')?.value ||
      inputs.projectType.querySelector(".selected-text").textContent.trim();
    if (projectTypeValue === "اختر نوع المشروع") {
      showError(inputs.projectType, "يرجى اختيار نوع المشروع");
      hasError = true;
    } else {
      removeError(inputs.projectType);
    }

    const budgetValue =
      inputs.budget.querySelector('input[type="hidden"]')?.value ||
      inputs.budget.querySelector(".selected-text").textContent.trim();
    if (budgetValue === "اختر الميزانية") {
      showError(inputs.budget, "يرجى اختيار الميزانية المتوقعة");
      hasError = true;
    } else {
      removeError(inputs.budget);
    }

    if (!inputs.details.value.trim()) {
      showError(inputs.details, "تفاصيل المشروع مطلوبة");
      hasError = true;
    } else {
      removeError(inputs.details);
    }

    if (hasError) {
      e.preventDefault();
    }
  });

  [inputs.name, inputs.email, inputs.phone, inputs.details].forEach((input) => {
    input.addEventListener("input", () => removeError(input));
  });
});

//  change theme after all document is loaded
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("theme-colors-grid");
  const root = document.documentElement;
  const resetBtn = document.getElementById("reset-settings");
  let selected = localStorage.getItem("selectedTheme") || null;

  // default colors
  const defaultTheme = {
    primary: "#3b82f6",
    secondary: "#2563eb",
    accent: "#93c5fd",
  };

  // paltte of colors
  const themes = [
    {
      name: "blue",
      primary: "#3b82f6",
      secondary: "#2563eb",
      accent: "#93c5fd",
    },
    {
      name: "pink",
      primary: "#db2777",
      secondary: "#ec4899",
      accent: "#f9a8d4",
    },
    {
      name: "teal",
      primary: "#0d9488",
      secondary: "#14b8a6",
      accent: "#5eead4",
    },
    {
      name: "cyan",
      primary: "#0891b2",
      secondary: "#06b6d4",
      accent: "#67e8f9",
    },
    {
      name: "orange",
      primary: "#f97316",
      secondary: "#ea580c",
      accent: "#fb923c",
    },
    {
      name: "yellow",
      primary: "#ca8a04",
      secondary: "#eab308",
      accent: "#fde047",
    },
  ];

  // function to reset variables of colors
  function applyTheme(theme) {
    root.style.setProperty("--color-primary", theme.primary);
    root.style.setProperty("--color-secondary", theme.secondary);
    root.style.setProperty("--color-accent", theme.accent);
  }

  //  create buttons for colors in paltte
  themes.forEach((theme) => {
    const btn = document.createElement("button");
    btn.className =
      "w-12 h-12 rounded-full shadow-lg transition-all duration-300 hover:scale-110 relative";
    btn.style.background = `linear-gradient(to bottom right, ${theme.primary}, ${theme.secondary})`;

    btn.onclick = () => {
      applyTheme(theme);
      localStorage.setItem("selectedTheme", theme.name);

      document.querySelectorAll("#theme-colors-grid button").forEach((b) => {
        b.classList.remove(
          "ring-4",
          "ring-blue-400",
          "ring-offset-4",
          "ring-offset-slate-900"
        );
      });
      btn.classList.add(
        "ring-4",
        "ring-blue-400",
        "ring-offset-4",
        "ring-offset-slate-900"
      );
    };

    grid.appendChild(btn);
  });

  // if there are colores saved in local storage?
  if (selected) {
    const saved = themes.find((t) => t.name === selected);
    if (saved) applyTheme(saved);
  } else {
    applyTheme(defaultTheme);
  }

  // button to reset
  resetBtn.onclick = () => {
    applyTheme(defaultTheme);
    localStorage.removeItem("selectedTheme");
  };
});

//  carousel settings (Splide Liberary)
document.addEventListener("DOMContentLoaded", function () {
  const splide = new Splide("#testimonials-carousel", {
    type: "loop",
    direction: "rtl",
    perPage: 3,
    perMove: 1,
    gap: "1rem",
    arrows: false,
    pagination: false,
  });

  document
    .getElementById("next-testimonial")
    .addEventListener("click", () => splide.go(">"));

  document
    .getElementById("prev-testimonial")
    .addEventListener("click", () => splide.go("<"));
  const indicators = document.querySelectorAll(".indicator");

  
  function updateIndicators(index) {
    indicators.forEach((btn, i) => {
      btn.classList.toggle("bg-accent", i === index);
      btn.classList.toggle("bg-slate-400", i !== index);
      btn.classList.toggle("scale-125", i === index);
    });
  }

  
  splide.on("move", function (newIndex) {
    updateIndicators(newIndex);
  });

  
  indicators.forEach((btn) => {
    btn.addEventListener("click", function () {
      splide.go(parseInt(this.dataset.slide));
    });
  });
  splide.mount();
  updateIndicators(0);
});
