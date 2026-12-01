import {
  Injectable,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  readStorage,
  writeStorage,
} from '../../shared/utils/storage';
import { CompanyProfileService } from './company-profile.service';

export type UserRole = 'seeker' | 'company' | 'admin';

const STORAGE_KEY = 'jobbreeze-role';
const ROLES: UserRole[] = ['seeker', 'company', 'admin'];

const DEMO_USERS: Record<
  UserRole,
  { name: string; email: string }
> = {
  seeker: {
    name: 'Robert Ciobanu',
    email: 'robert.ciobanu@jobbreeze.app',
  },
  company: {
    name: 'Laura Vasile',
    email: 'laura.vasile@novatech.example',
  },
  admin: {
    name: 'JobBreeze Admin',
    email: 'admin@jobbreeze.app',
  },
};

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly companyProfile = inject(
    CompanyProfileService,
  );

  readonly role = signal<UserRole>(
    ROLES.find(
      (role) => role === readStorage(STORAGE_KEY),
    ) ?? 'seeker',
  );
  readonly isCompany = computed(
    () => this.role() === 'company',
  );
  readonly isAdmin = computed(
    () => this.role() === 'admin',
  );

  readonly userName = computed(
    () => DEMO_USERS[this.role()].name,
  );
  readonly email = computed(
    () => DEMO_USERS[this.role()].email,
  );

  readonly displayName = computed(() =>
    this.isCompany()
      ? this.companyProfile.profile().name
      : this.userName(),
  );

  setRole(role: UserRole): void {
    this.role.set(role);
    writeStorage(STORAGE_KEY, role);
  }
}
