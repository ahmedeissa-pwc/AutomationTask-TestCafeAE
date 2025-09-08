import { t, Selector, ClientFunction } from "testcafe";
import casual from 'casual';


class LoginPageModel {
    constructor () {

        this.loginHeading= Selector('h2').withText('Login to your account');

        this.loginEmailTxt= Selector('input').withAttribute('data-qa', 'login-email');
        this.loginPasswordTxt= Selector('input').withAttribute('data-qa','login-password');
        this.loginBtn= Selector('button').withText('Login')
        this.incorrectEmailorPassword= Selector('p').withText('Your email or password is incorrect!')
        
    }

    //-------------------------------------Actions---------------------------------------

    async fillLoginEmailTxt(email)
    {   
        await t.expect(this.loginEmailTxt.visible).ok('Error: Email text box for login not visible')
        await t.click(this.loginEmailTxt)
        await t.typeText(this.loginEmailTxt,email)
    }

    async fillLoginPasswordTxt(password)
    {
        await t.expect(this.loginPasswordTxt.visible).ok('Error: password login text box for login not visible')
        await t.click(this.loginPasswordTxt)
        await t.typeText(this.loginPasswordTxt,password)
    }

    async clickOnLoginBtn()
    {
        await t.expect(this.loginBtn.visible).ok('Error: Login button not visible')
        await t.click(this.loginBtn)
    }

    //------------------------------------Assertions-------------------------------------
    async loginPageAssertion()
    {
        const url = ClientFunction(() => window.location.href)();
        await t.expect(url).contains('/login','Error: URl not match expected')
        await t.expect(this.loginHeading.visible).ok('Error: Sign Up Heading not visible')
    }

    async invalidEmailOrPasswordAssertion()
    {
        await t.expect(this.incorrectEmailorPassword.visible).ok('Error: Invalid Email or Password message not visible')
    }
    //-------------------------------------Methods---------------------------------------

    async login(email,password)
    {
        await this.fillLoginEmailTxt(email);
        await this.fillLoginPasswordTxt(password);
        await this.clickOnLoginBtn();
    }

}
export default new LoginPageModel();