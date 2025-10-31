document.addEventListener("DOMContentLoaded", async () => {
  const links = document.querySelectorAll(".check-login");

  // --- CASE 1: Handle clicks on protected links ---
  links.forEach(link => {
    link.addEventListener("click", async (event) => {
      event.preventDefault();

      try {
        const response = await fetch("/members/api/member/");
        const member = await response.json();

        if (member && member.email) {
          window.location.href = link.getAttribute("href");
        } else {
          window.location.href = "/signin/";
        }
      } catch (err) {
        console.error("Error checking login status:", err);
        window.location.href = "/signin/";
      }
    });
  });

  // --- CASE 2: Handle direct URL access ---
  const pathname = window.location.pathname;

  // Adjust these patterns to match your restricted URLs
  const protectedPatterns = [
    /^\/migrate-/,
    /^\/new-site-/
  ];

  const isProtected = protectedPatterns.some(pattern => pattern.test(pathname));

  if (isProtected) {
    try {
      const response = await fetch("/members/api/member/");
      const member = await response.json();

      if (!member || !member.email) {
        // Not logged in → redirect
        window.location.href = "/signin/";
      }
    } catch (err) {
      console.error("Error checking login status on direct access:", err);
      window.location.href = "/signin/";
    }
  }
});