
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  FormGroup,
  FormsModule
} from '@angular/forms';
import { ShopownerService, ShopOwner } from '../../services/shopowner.service';

@Component({
  selector: 'app-shopowner-crud',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule   
  ],
  templateUrl: './shopowner-crud.component.html',
  styleUrls: ['./shopowner-crud.component.css'],
})
export class ShopownerCrudComponent implements OnInit {
  owners: ShopOwner[] = [];
  loading = false;
  errorMsg = '';
  editingId: number | null = null;

  // 🔐 Password change
  pwdId: number | null = null;
  newPassword = '';

  // 💰 Revenue & Orders
  revId: number | null = null;
  revenue = 0;
  orders = 0;

  form!: FormGroup;

  constructor(private fb: FormBuilder, private api: ShopownerService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: [''], // required only for create
    });

    this.loadOwners();
  }

  loadOwners() {
    this.loading = true;
    this.errorMsg = '';

    this.api.getAll().subscribe({
      next: (data: ShopOwner[]) => {
        this.owners = data ?? [];
        this.loading = false;
      },
      error: (err: any) => {
        this.loading = false;
        this.errorMsg =
          err?.status === 0
            ? 'Backend not reachable (check Spring Boot is running + CORS).'
            : 'Failed to load owners.';
      },
    });
  }

  startEdit(row: ShopOwner) {
    this.editingId = row.id ?? null;
    this.form.patchValue({
      name: row.name,
      email: row.email,
      password: '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit() {
    this.editingId = null;
    this.form.reset();
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v: any = this.form.value;

    // ➕ CREATE
    if (this.editingId === null) {
      if (!v.password) {
        this.errorMsg = 'Password is required for new registration.';
        return;
      }

      this.api.create({
        name: v.name,
        email: v.email,
        password: v.password
      }).subscribe({
        next: () => {
          this.cancelEdit();
          this.loadOwners();
        },
        error: () => (this.errorMsg = 'Create failed.'),
      });

      return;
    }

    // ✏️ UPDATE (name + email only)
    this.api.update(this.editingId, {
      name: v.name,
      email: v.email
    }).subscribe({
      next: () => {
        this.cancelEdit();
        this.loadOwners();
      },
      error: () => (this.errorMsg = 'Update failed.'),
    });
  }

  deleteOwner(row: ShopOwner) {
    const id = row.id;
    if (!id) return;

    this.api.delete(id).subscribe({
      next: () => this.loadOwners(),
      error: () => (this.errorMsg = 'Delete failed.'),
    });
  }

  trackById(_: number, item: ShopOwner) {
    return item.id;
  }

  // 🔁 Activate / Deactivate
  toggleActive(row: ShopOwner) {
    const id = row.id!;
    if (row.active) {
      this.api.deactivate(id).subscribe({
        next: () => this.loadOwners(),
        error: () => (this.errorMsg = 'Deactivate failed'),
      });
    } else {
      this.api.activate(id).subscribe({
        next: () => this.loadOwners(),
        error: () => (this.errorMsg = 'Activate failed'),
      });
    }
  }

  // 🔐 Change Password
  openPassword(row: ShopOwner) {
    this.pwdId = row.id!;
    this.newPassword = '';
  }

  savePassword() {
    if (!this.pwdId || !this.newPassword.trim()) {
      this.errorMsg = 'Enter new password';
      return;
    }

    this.api.changePassword(this.pwdId, this.newPassword.trim()).subscribe({
      next: () => {
        this.pwdId = null;
        this.newPassword = '';
        this.loadOwners();
      },
      error: () => (this.errorMsg = 'Change password failed'),
    });
  }

  // 💰 Revenue & Orders
  openRevenue(row: ShopOwner) {
    this.revId = row.id!;
    this.revenue = 0;
    this.orders = 0;
  }

  saveRevenue() {
    if (!this.revId) return;

    this.api.addRevenue(this.revId, this.revenue, this.orders).subscribe({
      next: () => {
        this.revId = null;
        this.revenue = 0;
        this.orders = 0;
        this.loadOwners();
      },
      error: () => (this.errorMsg = 'Update revenue/orders failed'),
    });
  }
}












// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
// import { ShopownerService, ShopOwner } from '../../services/shopowner.service';

// @Component({
//   selector: 'app-shopowner-crud',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './shopowner-crud.component.html',
//   styleUrls: ['./shopowner-crud.component.css'],
// })
// export class ShopownerCrudComponent implements OnInit {
//   owners: ShopOwner[] = [];
//   loading = false;
//   errorMsg = '';
//   editingId: number | null = null;

//   pwdId: number | null = null;
// newPassword = '';

// revId: number | null = null;
// revenue = 0;
// orders = 0;


//   form!: FormGroup;

//   constructor(private fb: FormBuilder, private api: ShopownerService) {}

//   ngOnInit(): void {
//     this.form = this.fb.group({
//       name: ['', [Validators.required, Validators.minLength(3)]],
//       email: ['', [Validators.required, Validators.email]],
//       password: [''], // required only for create
//     });

//     this.loadOwners();
//   }

//   loadOwners() {
//     this.loading = true;
//     this.errorMsg = '';

//     // ✅ your service has getAll()
//     this.api.getAll().subscribe({
//       next: (data: ShopOwner[]) => {
//         this.owners = data ?? [];
//         this.loading = false;
//       },
//       error: (err: any) => {
//         this.loading = false;
//         this.errorMsg =
//           err?.status === 0
//             ? 'Backend not reachable (check Spring Boot is running + CORS).'
//             : 'Failed to load owners.';
//       },
//     });
//   }

//   startEdit(row: ShopOwner) {
//     this.editingId = row.id ?? null;
//     this.form.patchValue({
//       name: row.name,
//       email: row.email,
//       password: '',
//     });
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   }

//   cancelEdit() {
//     this.editingId = null;
//     this.form.reset();
//   }

//   submit() {
//     if (this.form.invalid) {
//       this.form.markAllAsTouched();
//       return;
//     }

//     const v: any = this.form.value;

//     // CREATE
//     if (this.editingId === null) {
//       if (!v.password) {
//         this.errorMsg = 'Password is required for new registration.';
//         return;
//       }

//       // ✅ your service has create()
//       this.api.create({ name: v.name, email: v.email, password: v.password }).subscribe({
//         next: () => {
//           this.cancelEdit();
//           this.loadOwners();
//         },
//         error: () => (this.errorMsg = 'Create failed.'),
//       });

//       return;
//     }

//     // UPDATE
//     // ✅ your service has update()
//     this.api.update(this.editingId, { name: v.name, email: v.email }).subscribe({
//       next: () => {
//         this.cancelEdit();
//         this.loadOwners();
//       },
//       error: () => (this.errorMsg = 'Update failed.'),
//     });
//   }

//   deleteOwner(row: ShopOwner) {
//     const id = row.id;
//     if (!id) return;

//     // ✅ your service has delete()
//     this.api.delete(id).subscribe({
//       next: () => this.loadOwners(),
//       error: () => (this.errorMsg = 'Delete failed.'),
//     });
//   }

//   trackById(_: number, item: ShopOwner) {
//     return item.id;
//   }

//   toggleActive(row: ShopOwner) {
//   const id = row.id!;
//   if (row.active) {
//     this.api.deactivate(id).subscribe({
//       next: () => this.loadOwners(),
//       error: () => (this.errorMsg = 'Deactivate failed'),
//     });
//   } else {
//     this.api.activate(id).subscribe({
//       next: () => this.loadOwners(),
//       error: () => (this.errorMsg = 'Activate failed'),
//     });
//   }
// }

// openPassword(row: ShopOwner) {
//   this.pwdId = row.id!;
//   this.newPassword = '';
// }

// savePassword() {
//   if (!this.pwdId || !this.newPassword.trim()) {
//     this.errorMsg = 'Enter new password';
//     return;
//   }

//   this.api.changePassword(this.pwdId, this.newPassword.trim()).subscribe({
//     next: () => {
//       this.pwdId = null;
//       this.newPassword = '';
//       this.loadOwners();
//     },
//     error: () => (this.errorMsg = 'Change password failed'),
//   });
// }

// openRevenue(row: ShopOwner) {
//   this.revId = row.id!;
//   this.revenue = 0;
//   this.orders = 0;
// }

// saveRevenue() {
//   if (!this.revId) return;

//   this.api.addRevenue(this.revId, this.revenue, this.orders).subscribe({
//     next: () => {
//       this.revId = null;
//       this.revenue = 0;
//       this.orders = 0;
//       this.loadOwners();
//     },
//     error: () => (this.errorMsg = 'Update revenue/orders failed'),
//   });
// }

// }
