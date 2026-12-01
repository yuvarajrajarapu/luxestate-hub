import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2,
  Plus,
  Edit,
  Trash2,
  Eye,
  Home,
  Users,
  TrendingUp,
  LogOut,
  Search,
  Filter,
  MoreVertical,
  CheckCircle,
  XCircle,
  Star,
  MessageSquare,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  documentId,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  updateDoc,
  type QueryConstraint,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Property, PROPERTY_CATEGORIES } from '@/types/property';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { getOptimizedUrl } from '@/lib/cloudinary';
import { formatPropertyPrice } from '@/lib/formatPrice';

const PROPERTY_PAGE_SIZE = 50;

const AdminDashboard: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [newEnquiryCount, setNewEnquiryCount] = useState<number | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState<string | null>(null);
  const { logout, user, userData } = useAuth();
  const navigate = useNavigate();
  const lastVisibleDoc = useRef<QueryDocumentSnapshot | null>(null);
  const loadingMoreRef = useRef(false);

  useEffect(() => {
    void fetchProperties(true);
  }, []);

  useEffect(() => {
    if (!user) return;

    let active = true;
    const fetchNewEnquiryCount = async () => {
      try {
        const response = await fetch('/api/admin/enquiries?summary=1', {
          headers: { Authorization: `Bearer ${await user.getIdToken()}` },
        });
        const result = await response.json() as { newCount?: unknown; error?: string };
        if (!response.ok) {
          throw new Error(result.error || 'Could not load new enquiry count.');
        }
        if (!Number.isSafeInteger(result.newCount) || Number(result.newCount) < 0) {
          throw new Error('The server returned an invalid new enquiry count.');
        }
        if (active) setNewEnquiryCount(Number(result.newCount));
      } catch (error) {
        if (active) console.error('Error fetching new enquiry count:', error);
      }
    };

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') void fetchNewEnquiryCount();
    };
    void fetchNewEnquiryCount();
    const timer = window.setInterval(() => void fetchNewEnquiryCount(), 60_000);
    document.addEventListener('visibilitychange', refreshWhenVisible);

    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [user]);

  useEffect(() => {
    filterProperties();
  }, [properties, searchQuery, categoryFilter]);

  const fetchProperties = async (reset = false) => {
    let cursor: QueryDocumentSnapshot | null = null;
    if (reset) {
      setLoading(true);
      setFetchError(null);
      lastVisibleDoc.current = null;
    } else {
      cursor = lastVisibleDoc.current;
      if (!hasMore || loadingMoreRef.current || !cursor) return;
      loadingMoreRef.current = true;
      setLoadingMore(true);
    }

    try {
      const constraints: QueryConstraint[] = [orderBy(documentId())];
      if (cursor) constraints.push(startAfter(cursor));
      constraints.push(limit(PROPERTY_PAGE_SIZE + 1));
      const propertiesQuery = query(
        collection(db, 'properties'),
        ...constraints
      );
      const querySnapshot = await getDocs(propertiesQuery);
      const pageDocs = querySnapshot.docs.slice(0, PROPERTY_PAGE_SIZE);
      const propertiesData = pageDocs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Property[];

      lastVisibleDoc.current = pageDocs[pageDocs.length - 1] ?? lastVisibleDoc.current;
      setHasMore(querySnapshot.docs.length > PROPERTY_PAGE_SIZE);
      setProperties((current) => reset ? propertiesData : [...current, ...propertiesData]);
      setFetchError(null);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setFetchError('Failed to load properties. Please try again.');
      toast.error('Failed to load properties');
    } finally {
      if (reset) setLoading(false);
      else {
        loadingMoreRef.current = false;
        setLoadingMore(false);
      }
    }
  };

  const filterProperties = () => {
    let filtered = [...properties];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.location.toLowerCase().includes(query) ||
          p.city.toLowerCase().includes(query)
      );
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    setFilteredProperties(filtered);
  };

  const handleDelete = async () => {
    if (!propertyToDelete) return;

    try {
      await deleteDoc(doc(db, 'properties', propertyToDelete));
      setProperties((prev) => prev.filter((p) => p.id !== propertyToDelete));
      toast.success('Property deleted successfully');
    } catch (error) {
      console.error('Error deleting property:', error);
      toast.error('Failed to delete property');
    } finally {
      setDeleteDialogOpen(false);
      setPropertyToDelete(null);
    }
  };

  const toggleFeatured = async (propertyId: string, currentValue: boolean) => {
    try {
      await updateDoc(doc(db, 'properties', propertyId), {
        isFeatured: !currentValue,
      });
      setProperties((prev) =>
        prev.map((p) =>
          p.id === propertyId ? { ...p, isFeatured: !currentValue } : p
        )
      );
      toast.success(currentValue ? 'Removed from featured' : 'Added to featured');
    } catch (error) {
      toast.error('Failed to update property');
    }
  };

  const toggleSoldOut = async (propertyId: string, currentValue: boolean) => {
    try {
      await updateDoc(doc(db, 'properties', propertyId), {
        isSoldOut: !currentValue,
      });
      setProperties((prev) =>
        prev.map((p) =>
          p.id === propertyId ? { ...p, isSoldOut: !currentValue } : p
        )
      );
      toast.success(currentValue ? 'Marked as available' : 'Marked as sold out');
    } catch (error) {
      toast.error('Failed to update property');
    }
  };

  const renderPropertyActions = (property: Property) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Actions for ${property.title}`}
          className="shrink-0"
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <Link
            to={`/property/${property.propertyCode || property.id}`}
            className="flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link
            to={`/admin/property/${property.id}/edit`}
            className="flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => toggleFeatured(property.id, property.isFeatured)}>
          <Star className="w-4 h-4 mr-2" />
          {property.isFeatured ? 'Remove Featured' : 'Mark Featured'}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => toggleSoldOut(property.id, property.isSoldOut)}>
          {property.isSoldOut ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark Available
            </>
          ) : (
            <>
              <XCircle className="w-4 h-4 mr-2" />
              Mark Sold Out
            </>
          )}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-red-600 focus:text-red-600"
          onClick={() => {
            setPropertyToDelete(property.id);
            setDeleteDialogOpen(true);
          }}
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const handleLogout = async () => {
    await logout();
    navigate('/admin');
  };

  const stats = [
    {
      label: 'Loaded Properties',
      value: properties.length,
      icon: Building2,
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Featured (loaded)',
      value: properties.filter((p) => p.isFeatured).length,
      icon: Star,
      color: 'from-amber-500 to-amber-600',
    },
    {
      label: 'For Sale (loaded)',
      value: properties.filter((p) => p.listingType === 'sale').length,
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
    },
    {
      label: 'For Rent (loaded)',
      value: properties.filter((p) => p.listingType === 'rent').length,
      icon: Home,
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex min-h-16 items-center justify-between gap-2 py-2">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="whitespace-nowrap text-sm font-semibold text-slate-900 sm:text-base">
                  Admin Dashboard
                </h1>
                <p className="hidden text-xs text-slate-500 sm:block">UMY Infra</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1 sm:gap-4">
              <Button variant="outline" size="sm" asChild className="h-9 gap-1.5 px-2 sm:gap-2 sm:px-3">
                <Link
                  to="/admin/dashboard/enquiries"
                  aria-label={newEnquiryCount
                    ? `Enquiries, ${newEnquiryCount} new`
                    : 'Enquiries'}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span className="hidden sm:inline">Enquiries</span>
                  {newEnquiryCount !== null && newEnquiryCount > 0 && (
                    <span
                      aria-hidden="true"
                      className="inline-flex min-w-5 h-5 items-center justify-center rounded-full bg-red-600 px-1.5 text-xs font-semibold leading-none text-white"
                    >
                      {newEnquiryCount}
                    </span>
                  )}
                </Link>
              </Button>
              <span className="hidden text-sm text-slate-600 md:inline">
                Welcome, {userData?.username || 'Admin'}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                aria-label="Logout"
                className="h-9 w-9 gap-2 p-0 sm:w-auto sm:px-3"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 py-5 sm:px-6 md:py-8 lg:px-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 sm:gap-4 md:mb-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-slate-100 p-3 shadow-sm sm:p-6"
            >
              <div className="flex items-center gap-2 sm:gap-4">
                <div
                  className={`h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center sm:h-12 sm:w-12`}
                >
                  <stat.icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-xl font-bold text-slate-900 sm:text-2xl">{stat.value}</p>
                  <p className="text-xs leading-tight text-slate-500 sm:text-sm">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Actions Bar */}
        <div className="mb-5 grid grid-cols-2 gap-3 sm:mb-6 sm:flex sm:flex-row sm:gap-4">
          <div className="relative col-span-2 min-w-0 flex-1 sm:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search loaded properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {PROPERTY_CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            asChild
            className="w-full gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 sm:w-auto"
          >
            <Link to="/admin/property/new">
              <Plus className="w-5 h-5" />
              Add Property
            </Link>
          </Button>
        </div>
        {hasMore && (
          <p className="mb-4 text-sm text-slate-500">
            Search and category filters apply to loaded properties. Load more to include additional listings.
          </p>
        )}

        {/* Properties Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="mt-4 text-slate-500">Loading properties...</p>
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="p-8 text-center">
              <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className={fetchError ? 'text-red-600' : 'text-slate-500'} role={fetchError ? 'alert' : undefined}>
                {fetchError || (properties.length ? 'No properties match your search' : 'No properties found')}
              </p>
              {fetchError && (
                <Button className="mt-4" variant="outline" onClick={() => void fetchProperties(true)}>
                  Try again
                </Button>
              )}
              {!properties.length && !fetchError && (
                <Button asChild className="mt-4" variant="outline">
                  <Link to="/admin/property/new">Add your first property</Link>
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="space-y-3 p-3 md:hidden">
                {filteredProperties.map((property, index) => (
                  <motion.article
                    key={property.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="rounded-xl border border-slate-100 bg-white p-3"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        {property.images[0] ? (
                          <img
                            src={getOptimizedUrl(property.images[0].url, {
                              width: 100,
                              height: 100,
                            })}
                            alt={property.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-slate-400">
                            <Building2 className="h-6 w-6" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-1">
                          <div className="min-w-0">
                            <p className="line-clamp-2 break-words text-sm font-semibold text-slate-900">
                              {property.title}
                            </p>
                            <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                              {property.location}, {property.city}
                            </p>
                          </div>
                          {renderPropertyActions(property)}
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <Badge variant="secondary" className="font-normal">
                            {PROPERTY_CATEGORIES.find((c) => c.value === property.category)
                              ?.label || property.category}
                          </Badge>
                          <p className="text-sm font-semibold text-slate-900">
                            {formatPropertyPrice(property.price, property.priceUnit)}
                          </p>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {property.isFeatured && (
                            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                              Featured
                            </Badge>
                          )}
                          {property.isSoldOut ? (
                            <Badge variant="destructive">Sold Out</Badge>
                          ) : (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                              Active
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>

              <div className="hidden overflow-x-auto md:block">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left py-4 px-4 font-medium text-slate-600 text-sm">
                      Property
                    </th>
                    <th className="text-left py-4 px-4 font-medium text-slate-600 text-sm">
                      Category
                    </th>
                    <th className="text-left py-4 px-4 font-medium text-slate-600 text-sm">
                      Price
                    </th>
                    <th className="text-left py-4 px-4 font-medium text-slate-600 text-sm">
                      Status
                    </th>
                    <th className="text-right py-4 px-4 font-medium text-slate-600 text-sm">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProperties.map((property, index) => (
                    <motion.tr
                      key={property.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100">
                            {property.images[0] ? (
                              <img
                                src={getOptimizedUrl(property.images[0].url, {
                                  width: 100,
                                  height: 75,
                                })}
                                alt={property.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <Building2 className="w-6 h-6" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 line-clamp-1">
                              {property.title}
                            </p>
                            <p className="text-sm text-slate-500">
                              {property.location}, {property.city}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <Badge variant="secondary" className="font-normal">
                          {PROPERTY_CATEGORIES.find((c) => c.value === property.category)
                            ?.label || property.category}
                        </Badge>
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-semibold text-slate-900">
                          {formatPropertyPrice(property.price, property.priceUnit)}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1">
                          {property.isFeatured && (
                            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                              Featured
                            </Badge>
                          )}
                          {property.isSoldOut ? (
                            <Badge variant="destructive">Sold Out</Badge>
                          ) : (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                              Active
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        {renderPropertyActions(property)}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
              </div>
            </>
          )}
        </div>
        {fetchError && properties.length > 0 && (
          <p className="mt-3 text-center text-sm text-red-600" role="alert">{fetchError}</p>
        )}
        {hasMore && (
          <div className="mt-6 text-center">
            <Button
              variant="outline"
              onClick={() => void fetchProperties()}
              disabled={loadingMore}
            >
              {loadingMore ? 'Loading...' : 'Load more properties'}
            </Button>
          </div>
        )}
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Property</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this property? This action cannot be
              undone and all associated media will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDashboard;
