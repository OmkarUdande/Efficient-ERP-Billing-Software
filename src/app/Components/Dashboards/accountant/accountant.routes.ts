import { Routes } from '@angular/router';
import { AccountantComponent } from './accountant.component';
import { AcdashboardComponent } from './acdashboard/acdashboard.component';
import { PlComponent } from './pl/pl.component';
import { MonthComponent } from './month/month.component';
import { PaymentsComponent } from './payments/payments.component';
import { InvoicesComponent } from '../accountant/invoices/invoices.component';
import { TaxComponent } from './tax/tax.component';


export const inventoryStaffRoutes: Routes = [
  { path: '', component: AccountantComponent },
  {path:'acdashboard',component:AcdashboardComponent},
  {path:'pl',component:PlComponent},
  {path:'month',component:MonthComponent},
  {path:'payments',component:PaymentsComponent},
  {path:'invoices',component:InvoicesComponent},
  {path:'tax',component:TaxComponent}





];
