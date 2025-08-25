class ThemeManager {
    constructor() {
        this.themeSwitch = document.getElementById("theme-switch");
        this.darkmode = localStorage.getItem("darkmode");
        this.init();
    }

    enable() {
        document.documentElement.classList.add("darkmode");
        localStorage.setItem("darkmode", "active");
    }


    disable() {
        document.documentElement.classList.remove("darkmode");
        localStorage.setItem("darkmode", "inactive");
    }

    init() {
        // Apply stored or system preference
        if (this.darkmode === "active" || 
           (!this.darkmode && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
            this.enable();
        }

        // Toggle on button click
        this.themeSwitch.addEventListener("click", () => {
            this.darkmode = localStorage.getItem("darkmode");
            this.darkmode !== "active" ? this.enable() : this.disable();
        });
    }
}
new ThemeManager()
