import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { ArrowLeft, Mail, MessageCircle, Phone, RefreshCw, Search, UserRound } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import type { CustomerEnquiry, EnquiryStatus } from '@/types/enquiry';

const PAGE_SIZE = 25;

async function adminRequest<T>(
  user: User | null,
  url: string,
  method = 'GET',
  body?: object
): Promise<T> {
  if (!user) throw new Error('Your administrator session has expired. Please sign in again.');
  const headers = new Headers({ Authorization: `Bearer ${await user.getIdToken()}` });
  if (body) headers.set('Content-Type', 'application/json');
  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await response.json() as T & { error?: string };
  if (!response.ok) throw new Error(result.error || 'The request could not be completed.');
  return result;
}

function formatCreatedAt(value: string | null): string {
  if (!value) return 'Date unavailable';
  return new Date(value).toLocaleString();
}

function isEnquiryStatus(value: string): value is EnquiryStatus {
  return value === 'new' || value === 'contacted' || value === 'closed';
}

const AdminEnquiries: React.FC = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [searchType, setSearchType] = useState('name');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState<CustomerEnquiry | null>(null);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const requestId = useRef(0);
  const detailRequestId = useRef(0);
  const cursorRef = useRef<string | null>(null);
  const loadingMoreRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  const loadPage = useCallback(async (reset: boolean) => {
    if (!reset && (!cursorRef.current || loadingMoreRef.current)) return;
    const currentRequestId = ++requestId.current;
    if (reset) {
      setLoading(true);
      setError('');
    } else {
      loadingMoreRef.current = true;
      setLoadingMore(true);
    }

    try {
      const params = new URLSearchParams({
        limit: String(PAGE_SIZE),
        searchType,
      });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (!reset && cursorRef.current) params.set('cursor', cursorRef.current);
      const result = await adminRequest<{
        enquiries: CustomerEnquiry[];
        nextCursor: string | null;
      }>(user, `/api/admin/enquiries?${params}`);
      if (currentRequestId !== requestId.current) return;
      setEnquiries((current) => reset ? result.enquiries : [...current, ...result.enquiries]);
      cursorRef.current = result.nextCursor;
      setCursor(result.nextCursor);
    } catch (loadError) {
      if (currentRequestId === requestId.current) {
        setError(loadError instanceof Error ? loadError.message : 'Could not load enquiries.');
      }
    } finally {
      if (currentRequestId === requestId.current) {
        setLoading(false);
        setLoadingMore(false);
      }
      if (!reset) loadingMoreRef.current = false;
    }
  }, [debouncedSearch, searchType, user]);

  useEffect(() => {
    cursorRef.current = null;
    setCursor(null);
    void loadPage(true);
  }, [debouncedSearch, loadPage]);

  const enquiryId = searchParams.get('enquiryId');
  useEffect(() => {
    if (!enquiryId || !user) return;
    const currentDetailRequestId = ++detailRequestId.current;
    let active = true;
    void adminRequest<{ enquiry: CustomerEnquiry }>(
      user,
      `/api/admin/enquiries?id=${encodeURIComponent(enquiryId)}`
    ).then(async ({ enquiry }) => {
      if (!active || currentDetailRequestId !== detailRequestId.current) return;
      setSelectedEnquiry(enquiry);
      if (!enquiry.isRead) {
        await adminRequest(user, '/api/admin/enquiries', 'PATCH', {
          id: enquiry.id,
          markRead: true,
        });
        if (active && currentDetailRequestId === detailRequestId.current) {
          setSelectedEnquiry((current) => current ? { ...current, isRead: true } : current);
          setEnquiries((current) =>
            current.map((item) => item.id === enquiry.id ? { ...item, isRead: true } : item)
          );
        }
      }
    }).catch((loadError: unknown) => {
      if (active && currentDetailRequestId === detailRequestId.current) {
        setError(loadError instanceof Error ? loadError.message : 'Could not open this enquiry.');
      }
    });
    return () => {
      active = false;
      detailRequestId.current += 1;
    };
  }, [enquiryId, user]);

  const visibleEnquiries = useMemo(() => enquiries.filter((enquiry) => {
    if (statusFilter === 'unread') return !enquiry.isRead;
    return statusFilter === 'all' || enquiry.status === statusFilter;
  }), [enquiries, statusFilter]);

  const markRead = async (enquiry: CustomerEnquiry) => {
    if (enquiry.isRead) return;
    await adminRequest(user, '/api/admin/enquiries', 'PATCH', {
      id: enquiry.id,
      markRead: true,
    });
    setEnquiries((current) =>
      current.map((item) => item.id === enquiry.id ? { ...item, isRead: true } : item)
    );
    setSelectedEnquiry((current) => current?.id === enquiry.id ? { ...current, isRead: true } : current);
  };

  const openEnquiry = (enquiry: CustomerEnquiry) => {
    setSelectedEnquiry(enquiry);
    if (searchParams.get('enquiryId') === enquiry.id) {
      void markRead(enquiry).catch((markError: unknown) => {
        setError(markError instanceof Error ? markError.message : 'Could not mark the enquiry as read.');
      });
    } else {
      setSearchParams({ enquiryId: enquiry.id }, { replace: true });
    }
  };

  const closeEnquiry = (open: boolean) => {
    if (open) return;
    setSelectedEnquiry(null);
    if (searchParams.has('enquiryId')) setSearchParams({}, { replace: true });
  };

  const updateStatus = async (enquiry: CustomerEnquiry, status: EnquiryStatus) => {
    setUpdating(true);
    setError('');
    try {
      await adminRequest(user, '/api/admin/enquiries', 'PATCH', { id: enquiry.id, status });
      setEnquiries((current) =>
        current.map((item) => item.id === enquiry.id ? { ...item, status } : item)
      );
      setSelectedEnquiry((current) => current?.id === enquiry.id ? { ...current, status } : current);
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Could not update enquiry status.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Customer Enquiries</h1>
            <p className="text-sm text-slate-500">Manage callback requests</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/admin/dashboard"><ArrowLeft className="mr-2 h-4 w-4" />Dashboard</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={`Search by ${searchType} prefix`}
                className="pl-9"
                aria-label={`Search enquiries by ${searchType}`}
              />
            </div>
            <Select value={searchType} onValueChange={setSearchType}>
              <SelectTrigger className="w-full md:w-36" aria-label="Search field">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="phone">Phone</SelectItem>
                <SelectItem value="email">Email</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48" aria-label="Filter enquiries">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All loaded enquiries</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <p className="mb-3 text-xs text-slate-500">
            Search uses the selected field and matches prefixes. Status filters apply to loaded results.
          </p>

          {error && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
              <span>{error}</span>
              <Button size="sm" variant="outline" onClick={() => void loadPage(true)}>Try again</Button>
            </div>
          )}

          {loading ? (
            <div className="py-12 text-center text-slate-500">Loading enquiries…</div>
          ) : visibleEnquiries.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              {enquiries.length ? 'No loaded enquiries match this filter.' : 'No customer enquiries yet.'}
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {visibleEnquiries.map((enquiry) => (
                <li key={enquiry.id}>
                  <button
                    type="button"
                    onClick={() => openEnquiry(enquiry)}
                    className="flex w-full flex-col gap-3 py-4 text-left transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:px-2"
                  >
                    <span className="flex min-w-0 items-start gap-3">
                      <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${enquiry.isRead ? 'bg-slate-300' : 'bg-blue-600'}`} aria-label={enquiry.isRead ? 'Read' : 'Unread'} />
                      <span className="min-w-0">
                        <span className="block truncate font-medium text-slate-900">{enquiry.name}</span>
                        <span className="mt-1 block text-sm text-slate-600">{enquiry.phone}</span>
                        <span className="mt-1 block text-xs text-slate-500">{formatCreatedAt(enquiry.createdAt)}</span>
                      </span>
                    </span>
                    <span className="flex flex-wrap items-center gap-2 pl-6 sm:pl-0">
                      <Badge variant={enquiry.status === 'new' ? 'default' : 'secondary'}>{enquiry.status}</Badge>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {cursor && (
            <div className="mt-5 text-center">
              <Button variant="outline" onClick={() => void loadPage(false)} disabled={loadingMore}>
                {loadingMore && <RefreshCw className="mr-2 h-4 w-4 animate-spin" />}
                {loadingMore ? 'Loading…' : 'Load more enquiries'}
              </Button>
            </div>
          )}
        </section>
      </main>

      <Dialog open={Boolean(selectedEnquiry)} onOpenChange={closeEnquiry}>
        {selectedEnquiry && (
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{selectedEnquiry.name}</DialogTitle>
              <DialogDescription>Received {formatCreatedAt(selectedEnquiry.createdAt)}</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <a href={`tel:${selectedEnquiry.phone}`}><Phone className="mr-2 h-4 w-4" />Call</a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a
                    href={`https://wa.me/${selectedEnquiry.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />WhatsApp
                  </a>
                </Button>
                {selectedEnquiry.email && (
                  <Button asChild size="sm" variant="outline">
                    <a href={`mailto:${selectedEnquiry.email}`}><Mail className="mr-2 h-4 w-4" />Email</a>
                  </Button>
                )}
              </div>

              <div className="space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
                <p className="flex items-center gap-2 text-slate-700">
                  <UserRound className="h-4 w-4 text-slate-500" />{selectedEnquiry.name}
                </p>
                <p className="flex items-center gap-2 text-slate-700">
                  <Phone className="h-4 w-4 text-slate-500" />{selectedEnquiry.phone}
                </p>
                {selectedEnquiry.email && (
                  <p className="flex items-center gap-2 break-all text-slate-700">
                    <Mail className="h-4 w-4 shrink-0 text-slate-500" />{selectedEnquiry.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Select
                  value={selectedEnquiry.status}
                  onValueChange={(value) => {
                    if (isEnquiryStatus(value)) void updateStatus(selectedEnquiry, value);
                  }}
                  disabled={updating}
                >
                  <SelectTrigger className="w-full sm:w-44" aria-label="Update enquiry status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="contacted">Contacted</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
};

export default AdminEnquiries;
