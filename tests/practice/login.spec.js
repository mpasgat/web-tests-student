import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  // Arrange
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  await mainPage.open();
  await mainPage.openLogin();

  // Act
  await loginPopup.submit();

  // Assert
  await expect(loginPopup.emailError).toHaveText('Email обязателен');
  await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API: в профиле виден email учебного аккаунта', async ({ authedPage }) => {
  // Arrange
  const { email } = loadCredentials();
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);

  // Act
  await mainPage.openProfile();

  // Assert
  await expect(profilePage.email).toHaveText(email);
});

test('регистрация: в профиле виден email нового пользователя', async ({ page }) => {
  // Arrange
  const user = {
    firstName: 'Тест',
    email: `autotest.${Date.now()}@example.com`,
    password: 'Autotest123',
  };
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  const registrationPage = new RegistrationPage(page);
  const profilePage = new ProfilePage(page);
  await mainPage.open();
  await mainPage.openLogin();
  await loginPopup.openRegistration();

  // Act
  await registrationPage.register(user);
  await mainPage.openProfile();

  // Assert
  await expect(profilePage.email).toHaveText(user.email);
});
