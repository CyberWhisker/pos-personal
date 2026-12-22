export type UserStatus = 'approved' | 'pending' | 'rejected';

export type UserRecord = {
    id: number;
    name: string;
    email: string;
    status: UserStatus;
    email_verified_at: string | null;
    created_at: string;
};
