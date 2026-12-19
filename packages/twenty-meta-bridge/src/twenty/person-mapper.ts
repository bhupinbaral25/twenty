import { Injectable } from '@nestjs/common';

interface MetaFieldData {
  name: string;
  values: string[];
}

interface PersonData {
  name: { firstName: string; lastName: string };
  phones: { primaryPhoneNumber: string; primaryPhoneCountryCode: string };
  emails: { primaryEmail: string };
}

const FIELD_ALIASES: Record<string, string[]> = {
  firstName: ['first_name', 'firstname', 'fname'],
  lastName: ['last_name', 'lastname', 'lname'],
  email: ['email', 'email_address', 'work_email'],
  phone: ['phone_number', 'mobile_number', 'phone', 'mobile'],
  fullName: ['full_name', 'name'],
};

@Injectable()
export class PersonMapper {
  mapFieldData(fieldData: MetaFieldData[]): PersonData {
    const raw: Record<string, string> = {};
    for (const f of fieldData) {
      raw[f.name.toLowerCase()] = f.values[0] ?? '';
    }

    const get = (canonical: string): string => {
      for (const alias of FIELD_ALIASES[canonical] ?? [canonical]) {
        if (raw[alias]) return raw[alias];
      }
      return '';
    };

    let firstName = get('firstName');
    let lastName = get('lastName');
    if (!firstName && !lastName) {
      const full = get('fullName');
      const parts = full.trim().split(' ');
      firstName = parts[0] ?? '';
      lastName = parts.slice(1).join(' ');
    }

    return {
      name: { firstName, lastName },
      phones: { primaryPhoneNumber: get('phone'), primaryPhoneCountryCode: '+1' },
      emails: { primaryEmail: get('email') },
    };
  }
}
