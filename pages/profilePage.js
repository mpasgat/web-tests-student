import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    // У значения email нет data-marker, поэтому ищем span сразу после подписи «Email:»
    this.email = page.locator('main span:text-is("Email:") + span');
  }
}
