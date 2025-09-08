import { t, Selector, ClientFunction } from "testcafe";
import casual from 'casual';
import homePageModel from "./homePageModel";


class SignUpPageModel {
    constructor () {
        this.randomString = Math.random().toString(36).substring(2, 10);
        this.randomEmail= `${this.randomString}@automation.testing`
        this.randomName = casual.full_name + ' By Automation Testing';
        this.randomPassword= this.randomString+ Math.random()+'by automation'
        this.registeredEmail='automation@task.testcafe'
        this.registeredName='TestCafe Automation Testing'

        this.signUpHeading= Selector('h2').withText('New User Signup!');
        this.signUpNameTxt= Selector('input').withAttribute('data-qa', 'signup-name');
        this.signUpEmailTxt= Selector('input').withAttribute('data-qa','signup-email');
        this.singUpBtn= Selector('button').withText('Signup')

        this.enterAccInfoHeading= Selector('h2.title.text-center').withText('ENTER ACCOUNT INFORMATION')
        this.nameAccInfoTxt= Selector('#name').withAttribute('data-qa','name');
        this.mrAccInfoCheckBox= Selector('#uniform-id_gender1')
        this.mrsAccInfoCheckBox= Selector('#uniform-id_gender2')
        this.emailsAccInfoTxt=Selector('#email')
        this.passwordAccInfo= Selector('#password')
        this.daysAccInfoDropdown= Selector('#days')
        this.monthsAccInfoDropdown= Selector('#months')
        this.yearsAccInfoDropdown= Selector('#years')
        this.newsletterAccInfoChecbox= Selector('#newsletter')
        this.specialOffersAccInfoCheckBox= Selector('#optin')

        this.firstNameAddressInfoTxt= Selector('#first_name')
        this.lastNameAddressInfoTxt= Selector('#last_name')
        this.companyAddressInfoTxt= Selector('#company')
        this.address1InfoTxt= Selector('#address1')
        this.address2InfoTxt= Selector('#address2')
        this.countryAddressInfoDropdown= Selector('#country')
        this.stateAddressInfoTxt= Selector('#state')
        this.cityAddressInfoTxt= Selector('#city')
        this.zipAddressInfoTxt= Selector('#zipcode')
        this.mobileAddressInfoTxt= Selector('#mobile_number')

        this.createAccountBtn= Selector('button.btn.btn-default').withText('Create Account')  
        this.emailExistMessage= Selector('p').withText('Email Address already exist!')      
    }

    //-------------------------------------Actions---------------------------------------

    async fillSignUpNameTxt(name)
    {   
        await t.expect(this.signUpNameTxt.visible).ok('Error: Email text box for sign up not visible')
        await t.click(this.signUpNameTxt)
        await t.typeText(this.signUpNameTxt,name)
    }

    async fillEmailSignUpTxt(email)
    {
        await t.expect(this.signUpEmailTxt.visible).ok('Error: Email text box for sign up not visible')
        await t.click(this.signUpEmailTxt)
        await t.typeText(this.signUpEmailTxt,email)
    }

    async clickOnSignUpBtn()
    {
        await t.expect(this.singUpBtn.visible).ok('Error: Sign Up button not visible')
        await t.click(this.singUpBtn)
    }

    async checkTitleAccInfoCheckBox()
    {
        await t.expect(this.mrAccInfoCheckBox.visible).ok('Error: Mr option not visible')
        await t.click(this.mrAccInfoCheckBox)
    }

    async fillNameAccInfo()
    {
        await t.expect(this.nameAccInfoTxt.visible).ok('Error: Name field not visible')
        await t.typeText(this.nameAccInfoTxt,'   *Updated By Automation*')
    }

    async fillPasswordAccInfo()
    {
        await t.expect(this.passwordAccInfo.visible).ok('Error: Password Account Information not visible')
        await t.click(this.passwordAccInfo)
        await t.typeText(this.passwordAccInfo, this.randomPassword)
    }

    async selectDay()
    {
        const randomDay = Math.floor(Math.random() * 28) + 1;
        const randomDaySelector= this.daysAccInfoDropdown.find('option').withAttribute('value',randomDay.toString())
        await t.expect(this.daysAccInfoDropdown.visible).ok('Error: Days Dropdown not visible')
        await t.click(this.daysAccInfoDropdown)
        await t.expect(randomDaySelector.visible).ok('Error: Used Random day not visible in dropdown')
        await t.click(randomDaySelector)
    }

    async selectMonth()
    {
        const months = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
            ];

        const randomMonth = months[Math.floor(Math.random() * months.length)];
        const randomMonthSelector= this.monthsAccInfoDropdown.find('option').withText(randomMonth)

        await t.expect(this.monthsAccInfoDropdown.visible).ok('Error: Months Dropdown not visible')
        await t.click(this.monthsAccInfoDropdown)

        await t.expect(randomMonthSelector.visible).ok('Error: Used Random Month not visible in dropdown')
        await t.click(randomMonthSelector)
    }

    async selectYear()
    {
        const randomYear = Math.floor(Math.random() * (2024 - 1900 + 1)) + 1900;
        const randomYearSelector= this.yearsAccInfoDropdown.find('option').withAttribute('value',randomYear.toString())
        await t.expect(this.yearsAccInfoDropdown.visible).ok('Error: Years Dropdown not visible')
        await t.click(this.yearsAccInfoDropdown)
        await t.expect(randomYearSelector.visible).ok('Error: Used Random year not visible')
        await t.click(randomYearSelector)
    }

    async fillDateOfBirthAccInfo()
    {
        await this.selectDay();
        await this.selectMonth();
        await this.selectYear();
    }

    async enableNewsLetterChecBox()
    {
        await t.expect(this.newsletterAccInfoChecbox.visible).ok('Error: New Letter Checkbox not visible')
        await t.click(this.newsletterAccInfoChecbox)
    }

    async enableSpecialOffersCheckBox()
    {
        await t.expect(this.specialOffersAccInfoCheckBox.visible).ok('Error: Special Offer Checkbox not visible')
        await t.click(this.specialOffersAccInfoCheckBox)
    }

    async fillTextBoxFields(selector)
    {
        const randomWord= casual.full_name
        await t.click(selector)
        await t.typeText(selector,randomWord + ' By Automation Testing')
    }

    async selectCountryAddressInfo()
    {   
        await t.expect(this.countryAddressInfoDropdown.visible).ok('Error: Country Dropdwon not visible')
        await t.click(this.countryAddressInfoDropdown)
        await t.click(this.countryAddressInfoDropdown.find('option').withAttribute('value','Singapore'))
    }

    async fillMobileNumberAddressInfo()
    {
        const randomNumber = Math.floor(Math.random() * (999999999 - 100000000 + 1)) + 100000000;
        await t.expect(this.mobileAddressInfoTxt.visible).ok('Error: Mobile Account Info not visible')
        await t.click(this.mobileAddressInfoTxt)
        await t.typeText(this.mobileAddressInfoTxt, ' 01'+ randomNumber.toString())
    }
  
    async clickOnCreateAccountBtn()
    {
        await t.expect(this.createAccountBtn.visible).ok('Error: Creaye Account button not visible')
        await t.click(this.createAccountBtn)
    }

    //------------------------------------Assertions-------------------------------------

    async signUpPageAssertion()
    {
        const url = ClientFunction(() => window.location.href)();
        await t.expect(url).contains('/login','Error: URl not match expected')
        await t.expect(this.signUpHeading.visible).ok('Error: Sign Up Heading not visible')
    }

    async accountInfoAssertion()
    {
        const url = ClientFunction(() => window.location.href)();
        await t
                .expect(url).contains('/signup','Error: URl not match expected')
                .expect(this.nameAccInfoTxt.value).eql(this.randomName)
                .expect(this.emailsAccInfoTxt.value).eql(this.randomEmail)
                .expect(this.enterAccInfoHeading.visible).ok('Error: Enter Account Information Headint not visible')
                .expect(this.nameAccInfoTxt.visible).ok('Error: Name Account Info TextBox not visible')
                .expect(this.mrAccInfoCheckBox.visible).ok('Error: Mr CheckBox not visible')
                .expect(this.mrsAccInfoCheckBox.visible).ok('Error: Mrs CheckBox not visible')
                .expect(this.passwordAccInfo.visible).ok('Error: Password Account Information not visible')
                .expect(this.daysAccInfoDropdown.visible).ok('Error: Days Dropdown not visible')
                .expect(this.monthsAccInfoDropdown.visible).ok('Error: Months Dropdown not visible')
                .expect(this.yearsAccInfoDropdown.visible).ok('Error: Years Dropdown not visible')
                .expect(this.newsletterAccInfoChecbox.visible).ok('Error: New Letter Checkbox not visible')
                .expect(this.specialOffersAccInfoCheckBox.visible).ok('Error: Special Offer Checkbox not visible')
                
                .expect(this.firstNameAddressInfoTxt.visible).ok('Error: First Name TextBox not visible')
                .expect(this.lastNameAddressInfoTxt.visible).ok('Error: Last Name TextBox not visible')
                .expect(this.companyAddressInfoTxt.visible).ok('Error: Company Account Info TextBox not visible')
                .expect(this.address1InfoTxt.visible).ok('Error: Address1 TextBox not visible')
                .expect(this.address2InfoTxt.visible).ok('Error: Address2 TextBox not visible')
                .expect(this.countryAddressInfoDropdown.visible).ok('Error: Country Dropdwon not visible')
                .expect(this.stateAddressInfoTxt.visible).ok('Error: State TextBox not visible')
                .expect(this.cityAddressInfoTxt.visible).ok('Error: City Account Info TextBox not visible')
                .expect(this.zipAddressInfoTxt.visible).ok('Error: ZIP TextBox not visible')
                .expect(this.mobileAddressInfoTxt.visible).ok('Error: Mobile Account Info not visible')
    }

    async emailExistMessageAssertion()
    {
        await t.expect(this.emailExistMessage.visible).ok('Error: Email Exist Message not visible')
    }

    //-------------------------------------Methods---------------------------------------

    async fillAccountInformation()
    {
        await this.checkTitleAccInfoCheckBox();
        await this.fillNameAccInfo();
        await this.fillPasswordAccInfo();
        await this.fillDateOfBirthAccInfo();
        await this.enableNewsLetterChecBox();
        await this.enableSpecialOffersCheckBox();

        await this.fillTextBoxFields(this.firstNameAddressInfoTxt)
        await this.fillTextBoxFields(this.lastNameAddressInfoTxt)
        await this.fillTextBoxFields(this.companyAddressInfoTxt)
        await this.fillTextBoxFields(this.address1InfoTxt)
        await this.fillTextBoxFields(this.address2InfoTxt)
        await this.selectCountryAddressInfo();
        await this.fillTextBoxFields(this.stateAddressInfoTxt)
        await this.fillTextBoxFields(this.cityAddressInfoTxt)
        await this.fillTextBoxFields(this.zipAddressInfoTxt)
        await this.fillMobileNumberAddressInfo();
    }

    async signUp()
    {
        await this.fillSignUpNameTxt(this.randomName);
        await this.fillEmailSignUpTxt(this.randomEmail);
        await this.clickOnSignUpBtn();
        await this.accountInfoAssertion();
        await this.fillAccountInformation();
        await this.clickOnCreateAccountBtn();

        await homePageModel.createdAccountAssertion();
        await homePageModel.clickOnConitnueBtn()
        await homePageModel.ActiveAccAssetion()

    }

}
export default new SignUpPageModel();