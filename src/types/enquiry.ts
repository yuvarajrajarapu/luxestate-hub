export type EnquiryStatus = 'new' | 'contacted' | 'closed';

export interface CustomerEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: EnquiryStatus;
  isRead: boolean;
  createdAt: string | null;
}
