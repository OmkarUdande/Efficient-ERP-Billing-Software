import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-success-popup',
  standalone: true,
  templateUrl: './popregister.component.html',
  styleUrls: ['./popregister.component.css'],
  imports: [MatDialogModule], // Import MatDialog explicitly
})
export class PopregisterComponent {
  constructor(
    public dialogRef: MatDialogRef<PopregisterComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  closeDialog() {
    this.dialogRef.close();
  }
}
