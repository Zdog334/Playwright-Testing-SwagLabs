import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly inventoryItems: Locator;
  readonly cartButton: Locator;
  readonly cartBadge: Locator;
  readonly burgerButton: Locator;
  readonly burgerButtonClose: Locator;
  readonly logoutLink: Locator;
  readonly restoreButton: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItems = page.locator('.inventory_item');
    this.cartButton = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.burgerButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.burgerButtonClose = page.locator('#react-burger-cross-btn')
    this.restoreButton = page.locator('#reset_sidebar_link')
  }

  async addItemToCart(index: number = 0) {
    const addButtons = this.page.locator('[data-test^="add-to-cart-"]');
    await addButtons.nth(index).click();
  }

  async addItemByName(name: string) {
    const item = this.page.locator('.inventory_item', { hasText: name });
    await item.locator('button').click();
  }

  async goToCart() {
    await this.click(this.cartButton);
  }

  async getCartBadge(): Promise<Locator> {
    return this.cartBadge;
  }

  async openBurgerMenu() {
    await this.click(this.burgerButton);
  }

  async closeBurgerMenu() {
    await this.click(this.burgerButtonClose)
  }

  async logout() {
    // assume menu is already open
    await this.click(this.logoutLink);
  }

  async itemCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async restorePage() {
    await this.click(this.restoreButton);
  }
}
