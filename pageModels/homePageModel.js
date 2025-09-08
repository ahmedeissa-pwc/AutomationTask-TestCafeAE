import { t, Selector, ClientFunction } from "testcafe";
import casual from 'casual';


class HomePageModel {

    constructor () {
        this.websiteURL= 'https://automationexercise.com/';
        this.signUPorLoginBtn= Selector('i.fa.fa-lock');
        this.automationExerciseHeading= Selector('h1').withText('Automation');
        this.fullFlagedHeading= Selector('h2').withText('Full-Fledged practice website for Automation Engineers');
        this.categoryHeading= Selector('h2').withText('CATEGORY');
        this.featuresItems= Selector('h2').withText('FEATURES ITEMS');
        this.brandsHeading= Selector('h2').withText('BRANDS');
        this.accountCreatedHeading= Selector('h2.title.text-center').withText('ACCOUNT CREATED!')//deleted

        this.continueBtn= Selector('a.btn.btn-primary').withText('Continue')
        this.loginAsBtn= Selector('a').withText(' Logged in as ')
        this.deleteAccountBtn= Selector('a').withText('Delete Account')
        this.deletedAccountHeading= Selector('h2').withAttribute('data-qa', 'account-deleted')

        this.logoutBtn= Selector('a').withText(' Logout')



    }

    //-------------------------------------Actions---------------------------------------
    async clickOnSignupLoginBtn()
    {
        await t.expect(this.signUPorLoginBtn.visible).ok('Error: Sign up or Login button not visible')
        await t.click(this.signUPorLoginBtn)
    }

    async clickOnConitnueBtn()
    {
        await t.expect(this.continueBtn.visible).ok('Error: Continue button not visible')
        await t.click(this.continueBtn)
    }

    async clickOnDeleteAccountBtn()
    {
        await t.expect(this.deleteAccountBtn.visible).ok('Error: Delete Account button not visible')
        await t.click(this.deleteAccountBtn)
    }

    async clickOnLogoutBtn()
    {
        await t.expect(this.logoutBtn.visible).ok('Error: Logout button not visible')
        await t.click(this.logoutBtn)
    }
    //-------------------------------------Methods------------------------------------

    async deleteAccount()
    {
        await this.clickOnDeleteAccountBtn();
        await this.deleteAccountAssertion();
    }

    //------------------------------------Assertions-------------------------------------

    async homePageAssertion()
    {
        await t
            .expect(this.automationExerciseHeading.visible).ok('Error: Automation Exercise Heading not visible')
            .expect(this.fullFlagedHeading.visible).ok('Error: Full Flaged Heading not visible')
            .expect(this.categoryHeading.visible).ok('Error: Category Heading not visible')
            .expect(this.featuresItems.visible).ok('Error: Feature Items not visible')
            .expect(this.brandsHeading.visible).ok('Error: Brands Heading not visible')
            .expect(this.signUPorLoginBtn.visible).ok('Error: Sign up/Login button not visible')
    }

    async createdAccountAssertion()
    {
        const url = ClientFunction(() => window.location.href)();
        await t
                .expect(url).contains('account_created','Error: URl not match expected')
                .expect(this.accountCreatedHeading.visible).ok('Error: Continue Button not visible')
    }

    async ActiveAccAssetion()
    {
        await t.expect(this.loginAsBtn.visible).ok('Error: Login as user not visible')
    }

    async deleteAccountAssertion()
    {
        const url = ClientFunction(() => window.location.href)();
        await t
                .expect(url).contains('/delete_account','Error: URl not match expected')
                .expect(this.deletedAccountHeading.visible).ok('Error: Deleted Account Heading not visible')
    }

}

export default new HomePageModel();