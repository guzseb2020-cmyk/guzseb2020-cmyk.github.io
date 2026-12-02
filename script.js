"use strict";

const initialProjects = [
  {
    id: 1,
    title: "EcoTech Solutions Community Hub",
    category: "Web Design",
    description: "Coursework project: An accessible community technology webpage built with semantic HTML5, CSS3 styling, embedded media, and interactive JavaScript visitor greetings.",
    technologies: "HTML5, CSS3, Interactive JavaScript",
    image: "images/project1.jpg",
    alt: "Screenshot of EcoTech Solutions webpage featuring navigation banner, interactive greeting button, and embedded community workshop video",
    repoUrl: "https://github.com"
  },
  {
    id: 2,
    title: "Custom Desktop Build & Home Lab Setup",
    category: "IT & Security",
    description: "Home side project: Assembled and benchmarked a custom desktop workstation with tempered glass cooling, configuring BIOS security settings and isolated virtual machines.",
    technologies: "PC Hardware, BIOS Security, Virtualization",
    image: "images/project2.jpg",
    alt: "Custom-built black desktop PC tower with tempered glass side panel and RGB cooling fans",
    repoUrl: "https://github.com"
  },
  {
    id: 3,
    title: "Python BMI Calculator & Input Validator",
    category: "IT & Security",
    description: "Coursework project: A Python command-line utility built in Google Colab that validates positive numeric user inputs and categorizes Body Mass Index results using conditional logic.",
    technologies: "Python 3, Conditional Logic, Input Validation",
    image: "images/project3.jpg",
    alt: "Screenshot of Python BMI Calculator code in Google Colab demonstrating input validation and conditional statements",
    repoUrl: "https://github.com"
  }
];

const serializedProjects = JSON.stringify(initialProjects);
const projectsData = JSON.parse(serializedProjects);

function renderProjects(projectList, containerElement) {
  containerElement.innerHTML = "";

  for (let i = 0; i < projectList.length; i += 1) {
    const project = projectList[i];

    const card = document.createElement("article");
    card.className = "project-card";

    card.innerHTML = `
      <img src="${project.image}" alt="${project.alt}" loading="lazy" width="600" height="375">
      <div class="project-card-body">
        <span class="project-badge">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-tech">Tech: ${project.technologies}</div>
        <a href="${project.repoUrl}" class="btn-outline" target="_blank" rel="noopener noreferrer">View on GitHub</a>
      </div>
    `;

    containerElement.appendChild(card);
  }
}

function setFieldError(inputElement, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    inputElement.classList.add("input-error");
    inputElement.setAttribute("aria-invalid", "true");
  } else {
    inputElement.classList.remove("input-error");
    inputElement.removeAttribute("aria-invalid");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("theme-toggle");
  const projectsGrid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    menuToggle.setAttribute("aria-expanded", String(nextState));
    primaryNav.classList.toggle("is-open", nextState);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
      menuToggle.focus();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (primaryNav.classList.contains("is-open")) {
        menuToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      }
    });
  });

  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  });

  renderProjects(projectsData, projectsGrid);

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-filter");
      if (selectedCategory === "all") {
        renderProjects(projectsData, projectsGrid);
      } else {
        const filtered = projectsData.filter(
          (item) => item.category === selectedCategory
        );
        renderProjects(filtered, projectsGrid);
      }
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const inquirySelect = document.getElementById("inquiry-type");
    const messageInput = document.getElementById("message");
    const consentCheckbox = document.getElementById("consent");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const inquiryError = document.getElementById("inquiry-error");
    const messageError = document.getElementById("message-error");
    const consentError = document.getElementById("consent-error");

    let isValid = true;

    const trimmedName = nameInput.value.trim();
    if (trimmedName.length < 2) {
      setFieldError(nameInput, nameError, "Please enter your name (at least 2 characters).");
      isValid = false;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (!inquirySelect.value) {
      setFieldError(inquirySelect, inquiryError, "Please select an inquiry topic.");
      isValid = false;
    } else {
      setFieldError(inquirySelect, inquiryError, "");
    }

    if (messageInput.value.trim().length < 10) {
      setFieldError(messageInput, messageError, "Please enter a message of at least 10 characters.");
      isValid = false;
    } else {
      setFieldError(messageInput, messageError, "");
    }

    if (!consentCheckbox.checked) {
      setFieldError(consentCheckbox, consentError, "Please confirm the privacy checkbox before submitting.");
      isValid = false;
    } else {
      setFieldError(consentCheckbox, consentError, "");
    }

    formFeedback.className = "form-feedback";
    if (!isValid) {
      formFeedback.classList.add("error");
      formFeedback.textContent = "Please fix the highlighted errors above and try again.";
      return;
    }

    formFeedback.classList.add("success");
    formFeedback.textContent = `Thank you, ${trimmedName}! Your message has been validated and recorded.`;
    contactForm.reset();
  });
});
