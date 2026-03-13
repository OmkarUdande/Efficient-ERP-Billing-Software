import { Routes } from '@angular/router';
import { InventoryStaffComponent } from './inventory-staff.component';
import { StockComponent } from './stock/stock.component';
import { IndashboardComponent } from './indashboard/indashboard.component';
import { RestockComponent } from './restock/restock.component';
import { SuppliersComponent } from './suppliers/suppliers.component';
import { PurchaseComponent } from './purchase/purchase.component';
import { IncomingComponent } from './incoming/incoming.component';

export const inventoryStaffRoutes: Routes = [
  { path: '', component: InventoryStaffComponent },
  { path: 'stock', component: StockComponent },
  { path: 'dashboard', component: IndashboardComponent },
  {path:"restock", component: RestockComponent},
  {path:"suppliers", component: SuppliersComponent},
  {path:"purchasde", component: PurchaseComponent},
  {path:"incoming", component: IncomingComponent},
];
