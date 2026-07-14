import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductDetails, getRelatedProducts } from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import ProductGallery from '../components/ProductGallery';
import ProductInfo from '../components/ProductInfo';
import PricingCard from '../components/PricingCard';
import FeatureCard from '../components/FeatureCard';
import ReviewCard from '../components/ReviewCard';
import RelatedProducts from '../components/RelatedProducts';
import FAQ from '../components/FAQ';
import { ShieldCheck, Truck, RotateCcw, Award, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProductDetails(id || 1);
      setProduct(data);
      
      // Fetch related products
      if (data.category) {
        const related = await getRelatedProducts(data.category, data.id);
        setRelatedProducts(related);
      }
    } catch (err) {
      setError(err.message || 'Failed to retrieve product details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
    // Scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-1 py-10 bg-neutral-50/50">
          <LoadingSkeleton />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-10 bg-neutral-50/50">
          <ErrorState message={error} onRetry={fetchDetails} />
        </main>
        <Footer />
      </div>
    );
  }

  // Pre-calculate prices
  const discountPercent = product.discountPercentage || 0;
  const originalPrice = product.price;
  const currentPrice = discountPercent > 0 
    ? Number((originalPrice * (1 - discountPercent / 100)).toFixed(2)) 
    : originalPrice;

  // Features list mockup based on real product specifications
  const features = [
    {
      title: 'Warranty Support',
      desc: product.warrantyInformation || '1-Year standard manufacturer warranty included.',
      icon: Award,
    },
    {
      title: 'Expedited Delivery',
      desc: product.shippingInformation || 'Standard home delivery dispatch within 3-5 working days.',
      icon: Truck,
    },
    {
      title: 'Hassle-Free Returns',
      desc: product.returnPolicy || 'Eligible for return and refund within 30 days of purchase.',
      icon: RotateCcw,
    },
    {
      title: 'Security Guaranteed',
      desc: 'Tested and verified to exceed original safety regulations.',
      icon: ShieldCheck,
    }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-neutral-50/30">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs sm:text-sm text-neutral-500 mb-8" aria-label="Breadcrumb">
          <Link to="/product/1" className="hover:text-indigo-600 transition-colors font-medium">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
          <span className="hover:text-indigo-600 transition-colors font-medium capitalize select-none cursor-pointer">{product.category}</span>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
          <span className="text-neutral-800 font-semibold truncate max-w-xs">{product.title}</span>
        </nav>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Image Gallery, Specifications, Features, Accordion, Reviews */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Gallery Section */}
            <section aria-label="Product Image Gallery">
              <ProductGallery images={product.images || [product.thumbnail]} title={product.title} />
            </section>

            {/* Product Specifications Section */}
            <section className="bg-white border border-neutral-100/80 rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-display text-xl font-bold text-neutral-900 mb-6">Technical Specifications</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div className="flex justify-between py-3 border-b border-neutral-100">
                  <span className="text-neutral-400">Brand</span>
                  <span className="font-medium text-neutral-800">{product.brand || 'Unbranded'}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-neutral-100">
                  <span className="text-neutral-400">SKU</span>
                  <span className="font-mono font-medium text-neutral-800">{product.sku || 'N/A'}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-neutral-100">
                  <span className="text-neutral-400">Category</span>
                  <span className="font-medium text-neutral-800 capitalize">{product.category}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-neutral-100">
                  <span className="text-neutral-400">Stock Status</span>
                  <span className={`font-semibold ${product.stock > 5 ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {product.availabilityStatus || `${product.stock} Units Remaining`}
                  </span>
                </div>
                {product.dimensions && (
                  <div className="flex justify-between py-3 border-b border-neutral-100 sm:col-span-2">
                    <span className="text-neutral-400">Dimensions (W × H × D)</span>
                    <span className="font-medium text-neutral-800">
                      {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} mm
                    </span>
                  </div>
                )}
                {product.weight > 0 && (
                  <div className="flex justify-between py-3 border-b border-neutral-100">
                    <span className="text-neutral-400">Weight</span>
                    <span className="font-medium text-neutral-800">{product.weight} kg</span>
                  </div>
                )}
                {product.minimumOrderQuantity > 0 && (
                  <div className="flex justify-between py-3 border-b border-neutral-100">
                    <span className="text-neutral-400">Min. Order Quantity</span>
                    <span className="font-medium text-neutral-800">{product.minimumOrderQuantity} unit(s)</span>
                  </div>
                )}
              </div>
            </section>

            {/* Product Highlight Features cards */}
            <section>
              <h3 className="font-display text-xl font-bold text-neutral-900 mb-6">Product Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feat, idx) => (
                  <FeatureCard key={idx} title={feat.title} desc={feat.desc} Icon={feat.icon} />
                ))}
              </div>
            </section>

            {/* Accordion FAQ Section */}
            <section>
              <h3 className="font-display text-xl font-bold text-neutral-900 mb-6">Frequently Asked Questions</h3>
              <FAQ />
            </section>

            {/* Reviews Section */}
            <section className="bg-white border border-neutral-100/80 rounded-3xl p-6 sm:p-8 shadow-sm">
              <ReviewCard reviews={product.reviews || []} overallRating={product.rating} />
            </section>

          </div>

          {/* Right Column: Pricing & Sticky Info Card (5 Columns) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            
            {/* Info details */}
            <ProductInfo product={product} />

            {/* Pricing Action card */}
            <PricingCard 
              product={product} 
              currentPrice={currentPrice} 
              originalPrice={originalPrice} 
              discountPercentage={discountPercent} 
            />

          </div>

        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <RelatedProducts products={relatedProducts} />
          </section>
        )}

      </main>

      <Footer />
    </div>
  );
}
