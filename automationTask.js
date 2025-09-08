
import singUpPageModel from './pageModels/singUpPageModel';
import homePageModel from './pageModels/homePageModel';
import loginPageModel from './pageModels/loginPageModel';

fixture`Automation Task Test Cases`
    .beforeEach(async t => {
        const now = new Date();
        const startTime = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
        console.log(`Test Started: ${t.testRun.test.name}` +' at '+ startTime);
        await t.maximizeWindow();
        await t.navigateTo(homePageModel.websiteURL)
    })
    .afterEach(async t => {
        const now = new Date();
        const endTime = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
        console.log(`Test Finished: ${t.testRun.test.name}` +' at '+ endTime);;
    });

test('Test Case 1: Register User', async t => {

    await homePageModel.homePageAssertion();
    await homePageModel.clickOnSignupLoginBtn();

    await singUpPageModel.signUpPageAssertion();
    await singUpPageModel.signUp();

    await homePageModel.deleteAccount();

});

test('Test Case 2: Login User with correct email and password [E2E sign Up then Login then Delete]', async t => {

    await homePageModel.homePageAssertion();
    await homePageModel.clickOnSignupLoginBtn();

    await singUpPageModel.signUpPageAssertion();
    await singUpPageModel.signUp();

    await homePageModel.clickOnLogoutBtn();
    await loginPageModel.loginPageAssertion();
    await loginPageModel.login(singUpPageModel.randomEmail, singUpPageModel.randomPassword);

    await homePageModel.ActiveAccAssetion();
    await homePageModel.deleteAccount();
});

test('Test Case 3: Login User with incorrect email and password', async t => {

    await homePageModel.homePageAssertion();
    await homePageModel.clickOnSignupLoginBtn();

    await loginPageModel.loginPageAssertion();
    await loginPageModel.login(singUpPageModel.randomEmail+'xx', singUpPageModel.randomPassword+'xx');

    await loginPageModel.invalidEmailOrPasswordAssertion();
});

test('Test Case 4: Logout User', async t => {

    await homePageModel.homePageAssertion();
    await homePageModel.clickOnSignupLoginBtn();

    await singUpPageModel.signUpPageAssertion();
    await singUpPageModel.signUp();

    await homePageModel.clickOnLogoutBtn();
    await loginPageModel.loginPageAssertion();
    await loginPageModel.login(singUpPageModel.randomEmail, singUpPageModel.randomPassword)

    await homePageModel.ActiveAccAssetion()
    await homePageModel.clickOnLogoutBtn();
    await loginPageModel.loginPageAssertion();

});

test('Test Case 5: Register User with existing email', async t => {

    await homePageModel.homePageAssertion();
    await homePageModel.clickOnSignupLoginBtn();

    await singUpPageModel.signUpPageAssertion();
    await singUpPageModel.fillSignUpNameTxt(singUpPageModel.registeredName);
    await singUpPageModel.fillEmailSignUpTxt(singUpPageModel.registeredEmail);

    await singUpPageModel.clickOnSignUpBtn();
    await singUpPageModel.emailExistMessageAssertion();
});

