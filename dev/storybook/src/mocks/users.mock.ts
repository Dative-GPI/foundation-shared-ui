import type { UserDetailsDTO } from "@dative-gpi/foundation-shared-domain/models";

export const CURRENT_USER: UserDetailsDTO = {
  id: "1",
  imageId: "1",
  email: "jane.doe@dative-gpi.com",
  phoneNumber: "+33600000000",
  firstName: "Jane",
  lastName: "Doe",
  adminAccess: false,
  hasSignedPolicies: true,
  languageCode: "fr-FR",
  timeZoneId: "Europe/Paris",
  allowNotifications: true,
  allowSms: false,
  allowEmails: true
};
