class Task4ThemeService {

    constructor() {
        this.theme = "Light";
        this.observers = [];
    }

    attach(observer) {
        this.observers.push(observer);
    }

    detach(observer) {
        this.observers = this.observers.filter(
            item => item !== observer
        );
    }

    notify() {
        this.observers.forEach(observer =>
            observer(this.theme)
        );
    }

    toggleTheme() {

        if (this.theme === "Light") {
            this.theme = "Dark";
        } else {
            this.theme = "Light";
        }

        this.notify();
    }

    getTheme() {
        return this.theme;
    }

}

export default new Task4ThemeService();