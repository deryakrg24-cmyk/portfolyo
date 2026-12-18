let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

let contactForm = document.querySelector("#contact-form");
let formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  let submitButton = contactForm.querySelector('input[type="submit"]');
  submitButton.disabled = true;
  formStatus.textContent = "Mesaj gönderiliyor...";

  try {
    let response = await fetch(contactForm.action, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: new FormData(contactForm),
    });

    let result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Mesaj gönderilemedi.");
    }

    contactForm.reset();
    formStatus.textContent = "Mesajınız başarıyla gönderildi.";
  } catch (error) {
    console.error(error);
    formStatus.textContent =
      "Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin.";
  } finally {
    submitButton.disabled = false;
  }
});
