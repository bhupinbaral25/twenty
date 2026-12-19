export type ColumnMapping = Record<string, string>;

const KNOWN_FIELDS: Record<string, string[]> = {
  firstName: ['first name', 'firstname', 'first_name', 'fname', 'prénom'],
  lastName: ['last name', 'lastname', 'last_name', 'lname', 'nom'],
  email: ['email', 'e-mail', 'email address', 'courriel'],
  phone: ['phone', 'phone number', 'mobile', 'telephone', 'tel', 'téléphone'],
  city: ['city', 'ville'],
  company: ['company', 'organization', 'entreprise', 'société'],
  jobTitle: ['job title', 'title', 'position', 'poste'],
};

export function autoDetectMapping(headers: string[]): ColumnMapping {
  const mapping: ColumnMapping = {};

  for (const header of headers) {
    const normalized = header.toLowerCase().trim();
    for (const [field, aliases] of Object.entries(KNOWN_FIELDS)) {
      if (aliases.includes(normalized)) {
        mapping[header] = field;
        break;
      }
    }
  }

  return mapping;
}

export function applyMapping(row: Record<string, string>, mapping: ColumnMapping): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [sourceCol, targetField] of Object.entries(mapping)) {
    if (row[sourceCol] !== undefined) {
      result[targetField] = row[sourceCol];
    }
  }
  return result;
}
