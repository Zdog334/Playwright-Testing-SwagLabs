import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly backHomeButton: Locator;
  readonly successHeader: Locator;
  readonly errorHeader: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.successHeader = page.locator('.complete-header');
    this.errorHeader = page.locator('[data-test="error"]');
    this.backButton = page.locator('[data-test="continue-shopping"]');
    
  }

  async fillInfo(first: string, last: string, postal: string) {
    await this.fill(this.firstNameInput, first);
    await this.fill(this.lastNameInput, last);
    await this.fill(this.postalCodeInput, postal);
    await this.click(this.continueButton);
  }

  async finish() {
    await this.click(this.finishButton);
  }

  async backToProducts() {
    await this.click(this.backHomeButton);
  }

  async goBack() {
    await this.click(this.backButton);
  }
  



  /*async getSuccessMessage(): Promise<string>{ 
    return this.getText(this.successHeader); 
  }
  Es mejor usar el locator en el test e identificar su contenido dentro del mismo, 
  */ 
}
