document.addEventListener("DOMContentLoaded", () => {

    const storedAudience = localStorage.getItem("audience");
    const storedName = localStorage.getItem("username");

    // Redirect returning users from index.html
    if((window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/")) && storedAudience) {
        alert(`Welcome back${storedName ? ', ' + storedName : ''}! Redirecting to your cinema section.`);
        window.location.href = storedAudience + ".html";
    }

    // Handle entry form submission
    const entryForm = document.getElementById("entryForm");
    if(entryForm){
        entryForm.addEventListener("submit", function(e){
            e.preventDefault();
            const age = parseInt(document.getElementById("age").value);
            const audience = document.getElementById("audience").value;
            const username = document.getElementById("username").value;

            localStorage.setItem("audience", audience);
            localStorage.setItem("username", username);

            // Age validation
            if(age <= 12 && (audience === "premium" || audience === "teen")) {
                const recommended = "family";
                const confirmRedirect = confirm(`Based on your age, Family Cinema is recommended. Switch there?`);
                if(confirmRedirect){
                    localStorage.setItem("audience", recommended);
                    window.location.href = recommended + ".html";
                    return;
                }
            }

            if(username) alert(`Welcome ${username}! Enjoy your cinema experience.`);
            window.location.href = audience + ".html";
        });
    }

    // Change Audience Button
    const changeBtn = document.getElementById("changeAudience");
    if(changeBtn){
        changeBtn.addEventListener("click", () => {
            localStorage.removeItem("audience");
            localStorage.removeItem("username");
            window.location.href = "index.html";
        });
    }

    // Book Ticket Buttons - Google Form integration
    const bookBtns = document.querySelectorAll(".bookTicket");
    if(bookBtns){
        bookBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                const audience = localStorage.getItem("audience") || "";
                const movie = btn.getAttribute("data-movie") || "";
                // Your Google Form pre-fill link
                const formURL = `https://forms.gle/ahjUrc3yFntMVssh7?usp=pp_url&entry.1234567890=${encodeURIComponent(audience)}&entry.0987654321=${encodeURIComponent(movie)}`;
                window.open(formURL, "_blank");
            });
        });
    }

});
