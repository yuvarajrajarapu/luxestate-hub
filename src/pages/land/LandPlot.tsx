import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/property/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import PageSeo from '@/components/seo/PageSeo';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LandPlot = () => {
  // Filter by mainCategory='land' and categorySlug='land-for-sale'
  const { properties, loading, error, hasMore, loadingMore, loadMore } = useProperties({
    mainCategory: 'land',
    categorySlug: 'land-for-sale'
  });

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title="Plots for Sale in India | UMY Infra"
        description="Browse land and plot listings for sale across India with UMY Infra."
        path="/land/plot"
      />
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-display text-3xl md:text-4xl text-primary mb-2">
              Plots for Sale
            </h1>
            <p className="text-muted-foreground">
              Find the perfect plot of land for your dream home or investment
            </p>
          </motion.div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-accent animate-spin" />
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-destructive">{error}</p>
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No plots available at the moment</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
              {properties.map((property) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>
          )}
          {!loading && !error && hasMore && (
            <div className="mt-8 flex justify-center">
              <Button
                variant="outline"
                onClick={() => void loadMore()}
                disabled={loadingMore}
              >
                {loadingMore && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {loadingMore ? 'Loading properties...' : 'Load more properties'}
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LandPlot;
