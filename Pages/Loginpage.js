class LoginPage {
  constructor(page) {
    this.page = page;

    // locators
    this.emailInput = page.getByTitle('Email');
    this.passwordInput = page.getByTitle('Password');
    this.loginButton = page.locator('button[name="send"]');
  }

  async open() {
    await this.page.goto(
      'https://mcstaging.radwell.eu/uk/customer/account/login',
      { waitUntil: 'networkidle' }
    );
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await this.page.waitForURL('**/customer/account/**', { timeout: 15000 });
  }
}

module.exports = { LoginPage };
