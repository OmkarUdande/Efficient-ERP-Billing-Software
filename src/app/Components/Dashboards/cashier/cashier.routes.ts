import { Routes } from '@angular/router';
import { CashierComponent } from './cashier.component';
import { NewpaymentComponent } from './newpayment/newpayment.component';
import { HistoryComponent } from './history/history.component';
import { CashComponent } from './cash/cash.component';
import { ChdashboardComponent } from './chdashboard/chdashboard.component';
import { InvoiceComponent } from './invoice/invoice.component';
import { EODComponent } from './eod/eod.component';

export const inventoryStaffRoutes: Routes = [
  { path: '', component: CashierComponent },
  {path:'chdashboard', component: ChdashboardComponent},
  { path: 'newpayment', component: NewpaymentComponent },
  {path:"history", component: HistoryComponent},
  {path:"cash",component:CashComponent},
  {path:"invoice",component:InvoiceComponent},
  {path:"eod",component:EODComponent}



];
