export interface User {
  uid: string;
  name: string;
  email: string;
  teamId: string;
  credits: number;
  isTeamOwner: boolean;
  isPro: boolean;
  isStandard: boolean;
}
