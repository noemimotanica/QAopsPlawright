//const {LoginPage} = require('./LoginPage');
import { LoginPage } from "./LoginPage";
import { DashboardPage } from "./DashboardPage";
// const {DashboardPage} = require('./DashboardPage');
import {OrdersHistoryPage} from './OrdersHistoryPage';
import {OrdersReviewPage} from './OrdersReviewPage';
//const {OrdersHistoryPage} = require('./OrdersHistoryPage');
//const {OrdersReviewPage} = require('./OrdersReviewPage');
import {CartPage} from './CartPage';
//const {CartPage} = require('./CartPage');
import {Page} from '@playwright/test';
export class POManager
{
    //object is going inside
    loginPage:LoginPage;
    dashboardPage:DashboardPage;
    ordersHistoryPage:OrdersHistoryPage;
    ordersReviewPage:OrdersReviewPage;
    cartPage:CartPage;
    page:Page;


constructor(page:Page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    this.ordersReviewPage = new OrdersReviewPage(this.page);
    this.cartPage = new CartPage(this.page);


}

getLoginPage()
{
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashboardPage()
{
    return this.dashboardPage;
}
getOrdersHistoryPage()
{
    return this.ordersHistoryPage;
}

getOrdersReviewPage()
{
    return this.ordersReviewPage;
}
}
