document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector("#menu-burgercontainer");
    const dropdown = document.querySelector("#DropdownBox");
    const closeButton = document.querySelector("#exitIcon");
    const menuLinks = document.querySelectorAll("#navcon-mobile .anchor");

    if (!hamburger || !dropdown || !closeButton) return;

    function openMenu() {
        dropdown.classList.add("active");
        dropdown.setAttribute("aria-hidden", "false");
        hamburger.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    function closeMenu() {
        dropdown.classList.remove("active");
        dropdown.setAttribute("aria-hidden", "true");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
        hamburger.focus();
    }

    hamburger.addEventListener("click", openMenu);
    closeButton.addEventListener("click", closeMenu);

    menuLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Close when clicking the dimmed area outside the menu.
    dropdown.addEventListener("click", (event) => {
        if (event.target === dropdown) closeMenu();
    });

    // Close with Escape.
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && dropdown.classList.contains("active")) {
            closeMenu();
        }
    });
});