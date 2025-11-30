exports.LoginPage = 
class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginLink="#login2";
        this.usernameinput="#loginusername";
        this.passwordinput="#loginpassword";
        this.loginbutton="//button[normalize-space()='Log in']";
    }

    async gotoLoginPage() {
        await this.page.goto("https://www.demoblaze.com/");
    }

    async login(username, password) {
        await this.page.locator(this.loginLink).click();
        await this.page.locator(this.usernameinput).fill(username);
        await this.page.locator(this.passwordinput).fill(password);
        await this.page.locator(this.loginbutton).click();

    }}