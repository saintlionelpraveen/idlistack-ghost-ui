document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".check-login");

  links.forEach(link => {
    link.addEventListener("click", async (event) => {
      event.preventDefault();

      try {
        // Check login status using Ghost Members API
        const response = await fetch("/members/api/member/");
        const member = await response.json();

        if (member && member.email) {
          // User is logged in → allow access
          window.location.href = link.getAttribute("href");
        } else {
          // Not logged in → redirect to /signin
          window.location.href = "/signin/";
        }
      } catch (err) {
        console.error("Error checking login status:", err);
        window.location.href = "/signin/";
      }
    });
  });
});
