// AI-assisted starter JavaScript. Source: OpenAI ChatGPT, 27 November 2026.
// Read each function and customise it as part of your individual assessment.

// Mobile navigation: opens and closes the menu when the button is clicked.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

// FEATURE 1: Product category filter.
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const filterMessage = document.querySelector("#filter-message");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosenCategory = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach(function (item) {
      item.classList.remove("selected");
    });
    button.classList.add("selected");

    productCards.forEach(function (card) {
      if (chosenCategory === "all" || card.dataset.category === chosenCategory) {
        card.hidden = false;
        visibleCount++;
      } else {
        card.hidden = true;
      }
    });

    if (visibleCount > 0) {
      filterMessage.textContent = "Showing " + visibleCount + " product type(s).";
    } else {
      filterMessage.textContent = "No products found in this category.";
    }
  });
});

// FEATURE 2: Shopping-list builder prepares an enquiry for WhatsApp.
let shoppingItems = [];
const shoppingList = document.querySelector("#shopping-list");
const listMessage = document.querySelector("#list-message");
const addButtons = document.querySelectorAll(".add-item");
const clearButton = document.querySelector("#clear-list");
const sendButton = document.querySelector("#send-list");

function displayShoppingList() {
  if (!shoppingList) return;
  shoppingList.innerHTML = "";

  if (shoppingItems.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "Your list is empty. Add an item to begin.";
    shoppingList.appendChild(emptyItem);
  } else {
    shoppingItems.forEach(function (item) {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      shoppingList.appendChild(listItem);
    });
  }
}

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedItem = button.dataset.item;
    if (shoppingItems.includes(selectedItem)) {
      listMessage.textContent = selectedItem + " is already on your list.";
    } else {
      shoppingItems.push(selectedItem);
      listMessage.textContent = selectedItem + " added to your list.";
      displayShoppingList();
    }
  });
});

if (clearButton) {
  clearButton.addEventListener("click", function () {
    shoppingItems = [];
    displayShoppingList();
    if (listMessage) listMessage.textContent = "Your shopping list has been cleared.";
  });
}

if (sendButton) {
  sendButton.addEventListener("click", function () {
    if (shoppingItems.length === 0) {
      listMessage.textContent = "Please add at least one item before sending.";
    } else {
      const message = "Hello Anita and Son's Retail Shop. I would like to enquire about: " + shoppingItems.join(", ") + ". Please confirm availability and prices.";
      const whatsappURL = "https://wa.me/256749552014?text=" + encodeURIComponent(message);
      window.open(whatsappURL, "_blank", "noopener");
      listMessage.textContent = "WhatsApp opened with your enquiry. Press Send in WhatsApp to deliver it.";
    }
  });
}

// Contact page form: validates fields and opens WhatsApp with a prepared message.
const enquiryForm = document.querySelector("#enquiry-form");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const customerName = document.querySelector("#customer-name").value.trim();
    const customerMessage = document.querySelector("#customer-message").value.trim();
    const formStatus = document.querySelector("#form-status");

    if (customerName === "" || customerMessage === "") {
      formStatus.textContent = "Please enter your name and message.";
    } else {
      const message = "Hello Anita and Son's Retail Shop. My name is " + customerName + ". " + customerMessage;
      const whatsappURL = "https://wa.me/256749552014?text=" + encodeURIComponent(message);
      window.open(whatsappURL, "_blank", "noopener");
      formStatus.textContent = "WhatsApp opened. Press Send there so the shop receives your message.";
    }
  });
}
