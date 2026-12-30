// ============================================================
// YummyGo – Good Food, Good Mood!
// Main application bringing together all interactive sections:
// Homepage Hero, Popular Today, Food Categories, Searchable Menu,
// Shopping Cart, Special Offers, Did You Know? Facts,
// Latest Food News, About Us, Contact Form, and Footer.
// ============================================================

import { FormEvent, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChefHat,
  Coffee,
  Flame,
  Globe,
  Heart,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Sun,
  Tag,
  UtensilsCrossed,
  X,
  Youtube,
  Share2,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  FOOD_FACTS,
  FOOD_NEWS,
  FoodFact,
  MENU_ITEMS,
  MenuItem,
  NewsArticle,
  SPECIAL_OFFERS,
  SpecialOffer,
} from './data/menuData';
import { Header } from './components/Header';
import { FoodVisual } from './components/FoodVisual';
import { MenuCard } from './components/MenuCard';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { ArticleModal } from './components/ArticleModal';

/** Helper to render the matching icon for a Did You Know? food fact */
function FactIcon({ name }: { name: FoodFact['iconName'] }) {
  switch (name) {
    case 'flame':
      return <Flame className="h-6 w-6" aria-hidden="true" />;
    case 'sun':
      return <Sun className="h-6 w-6" aria-hidden="true" />;
    case 'leaf':
      return <Leaf className="h-6 w-6" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-6 w-6" aria-hidden="true" />;
    case 'globe':
      return <Globe className="h-6 w-6" aria-hidden="true" />;
    case 'coffee':
      return <Coffee className="h-6 w-6" aria-hidden="true" />;
    case 'heart':
      return <Heart className="h-6 w-6" aria-hidden="true" />;
    default:
      return <Star className="h-6 w-6" aria-hidden="true" />;
  }
}

export default function App() {
  // ---- Navigation & Section Refs ----
  const menuSectionRef = useRef<HTMLElement | null>(null);

  // ---- Search & Category Filter State ----
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  // ---- Shopping Cart State ----
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedOffer, setAppliedOffer] = useState<SpecialOffer | null>(null);

  // ---- Did You Know? Random Fact State ----
  const [factIndex, setFactIndex] = useState(0);
  const [factAnimKey, setFactAnimKey] = useState(0);

  // ---- Latest Food News Reader Modal ----
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  // ---- Contact Us Form State & Validation ----
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactErrors, setContactErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // ---- Lightweight Toast Notification ----
  const [toastText, setToastText] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToastText(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastText(null);
    }, 2400);
  };

  // ---- Derived Data ----
  const popularItems = useMemo(() => MENU_ITEMS.filter((item) => item.popular), []);

  const filteredMenuItems = useMemo(() => {
    const query = appliedSearch.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, appliedSearch]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const getItemQuantity = (itemId: string) => {
    return cart.find((entry) => entry.item.id === itemId)?.quantity ?? 0;
  };

  // Pick 3 supporting preview facts distinct from the active featured fact
  const previewFacts = useMemo(() => {
    return [1, 2, 3].map((offset) => FOOD_FACTS[(factIndex + offset) % FOOD_FACTS.length]);
  }, [factIndex]);

  const currentFact = FOOD_FACTS[factIndex];

  // ---- Handlers: Smooth scroll & Category Filtering ----
  const scrollToMenu = () => {
    menuSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectCategory = (category: CategoryId, shouldScroll = false) => {
    setSelectedCategory(category);
    if (shouldScroll) {
      scrollToMenu();
    }
  };

  // ---- Handlers: Search Bar ----
  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    setAppliedSearch(searchInput.trim());
    scrollToMenu();
  };

  const handleSearchInputChange = (value: string) => {
    setSearchInput(value);
    setAppliedSearch(value.trim());
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setAppliedSearch('');
  };

  // ---- Handlers: Shopping Cart ----
  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    showToast(`Added ${item.name} to cart`);
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
    setAppliedOffer(null);
  };

  const handleApplyOfferCode = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, message: 'Please enter a demo offer code first.' };
    }
    const matched = SPECIAL_OFFERS.find((offer) => offer.code === code);
    if (!matched) {
      return { ok: false, message: 'Code not found. Try PIZZA20, BIRYANI50, or SWEET15.' };
    }
    if (matched.discountType === 'bogo-note') {
      return {
        ok: true,
        message: 'Burger Buy 1 Get 1 is a demo showcase offer—explore Burgers to try it!',
      };
    }
    setAppliedOffer(matched);
    const hasMatchingItem = cart.some((entry) => entry.item.category === matched.targetCategory);
    return {
      ok: true,
      message: hasMatchingItem
        ? `Offer ${matched.code} applied to your cart!`
        : `Code saved! Add a ${matched.targetCategory} item to see the discount.`,
    };
  };

  const handleTryOffer = (offer: SpecialOffer) => {
    if (offer.discountType !== 'bogo-note') {
      setAppliedOffer(offer);
      showToast(`Demo code ${offer.code} ready!`);
    } else {
      showToast('Showing Burger items for this demo offer');
    }
    handleSelectCategory(offer.targetCategory, true);
  };

  // ---- Handler: Did You Know? Random Fact ----
  const handleShowAnotherFact = () => {
    let nextIndex = factIndex;
    while (nextIndex === factIndex && FOOD_FACTS.length > 1) {
      nextIndex = Math.floor(Math.random() * FOOD_FACTS.length);
    }
    setFactIndex(nextIndex);
    setFactAnimKey((prev) => prev + 1);
  };

  // ---- Handler: Contact Form Validation (No data stored or sent) ----
  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    const errors: { name?: string; email?: string; message?: string } = {};
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();

    if (trimmedName.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (trimmedMessage.length < 10) {
      errors.message = 'Please write a short message (at least 10 characters).';
    }

    setContactErrors(errors);

    if (Object.keys(errors).length === 0) {
      setContactSubmitted(true);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      showToast('Thank you! Your demo message was received.');
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* 1. Sticky Top Navigation Bar */}
      <Header cartCount={totalCartItems} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        {/* 2. Eye-Catching Homepage Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-b from-cream via-canvas to-canvas pb-14 pt-10 sm:pb-20 sm:pt-14"
        >
          {/* Warm decorative glow shapes behind hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-300/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left text column */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-semibold text-orange-700">
                  Good Food, Good Mood!
                </p>

                <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight text-ink">
                  Welcome to{' '}
                  <span className="bg-gradient-to-r from-orange-600 via-red-500 to-amber-500 bg-clip-text text-transparent">
                    YummyGo!
                  </span>
                </h1>

                <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-muted">
                  Discover delicious food and make every meal special. Explore pizza, crispy
                  burgers, aromatic biryani, dosas, cool desserts, and refreshing drinks.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToMenu}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-red-600 px-7 text-sm font-bold text-white shadow-md transition-transform hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                  >
                    <span>Explore Food</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#offers"
                    className="inline-flex h-12 items-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink transition-colors hover:border-orange-300 hover:bg-cream"
                  >
                    View Special Offers
                  </a>
                </div>
              </div>

              {/* Right hero food showcase photograph */}
              <div className="lg:col-span-6">
                <div className="yummy-card-shadow h-full overflow-hidden rounded-[2rem] border border-line bg-white">
                  <FoodVisual
                    visual="hero"
                    alt="Delicious feast with freshly baked pizza, stacked burger, and golden crispy fries"
                    className="aspect-[16/11] h-full w-full lg:aspect-auto lg:min-h-[380px]"
                    imgClassName="hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Clean horizontal highlight strip below hero split */}
            <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-line bg-white p-5 sm:grid-cols-4 sm:gap-6 sm:p-6">
              <div>
                <p className="tabular-nums font-display text-2xl font-extrabold text-orange-600">8</p>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">Food Categories</p>
              </div>
              <div>
                <p className="tabular-nums font-display text-2xl font-extrabold text-red-600">
                  {MENU_ITEMS.length}
                </p>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">Tasty Sample Dishes</p>
              </div>
              <div>
                <p className="tabular-nums font-display text-2xl font-extrabold text-amber-600">
                  ₹89–₹299
                </p>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">Student-Friendly Prices</p>
              </div>
              <div>
                <p className="tabular-nums font-display text-2xl font-extrabold text-ink">
                  {FOOD_FACTS.length}
                </p>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">Fun Food Facts</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Popular Today Section */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-orange-700">Customer Favourites</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Popular Today
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleSelectCategory('all', true)}
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-orange-700 transition-colors hover:text-red-600 sm:self-auto"
            >
              <span>See full menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                quantityInCart={getItemQuantity(item.id)}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* 4. Food Categories Section (All 8 Requested Categories) */}
        <section id="categories" className="bg-cream py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-red-600">Browse by Craving</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Food Categories
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Click any category card below to instantly filter and explore matching dishes in
                our menu.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                const count = MENU_ITEMS.filter((i) => i.category === category.id).length;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleSelectCategory(category.id, true)}
                    className={`yummy-card-shadow group flex flex-col overflow-hidden rounded-3xl border bg-white text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                      isActive ? 'border-orange-500 ring-2 ring-orange-200' : 'border-line'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-cream">
                      <FoodVisual
                        visual={category.visual}
                        alt={category.name}
                        className="h-full w-full"
                        imgClassName="group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                        {category.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {category.tagline} · <span className="tabular-nums">{count}</span> items
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Search Bar & Full Interactive Food Menu */}
        <section
          id="menu"
          ref={menuSectionRef}
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-orange-700">Explore & Order</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Our Food Menu
              </h2>
            </div>

            {/* Functional Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex w-full max-w-md items-center gap-2 rounded-full border border-line bg-white p-1.5 shadow-sm focus-within:border-orange-500"
              role="search"
              aria-label="Search food items"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <input
                type="text"
                value={searchInput}
                onChange={(event) => handleSearchInputChange(event.target.value)}
                placeholder="Search pizza, dosa, biryani..."
                className="h-9 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted/75 focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                className="h-9 shrink-0 rounded-full bg-orange-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
              >
                Search
              </button>
            </form>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            className="mt-7 flex gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Filter menu by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-ink text-white'
                  : 'border border-line bg-white text-ink-muted hover:border-orange-300 hover:text-ink'
              }`}
            >
              All Dishes
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-orange-600 text-white'
                    : 'border border-line bg-white text-ink-muted hover:border-orange-300 hover:text-ink'
                }`}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>

          {/* Results summary */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <p>
              Showing <span className="tabular-nums font-semibold text-ink">{filteredMenuItems.length}</span>{' '}
              {filteredMenuItems.length === 1 ? 'dish' : 'dishes'}
              {selectedCategory !== 'all' &&
                ` in ${CATEGORIES.find((c) => c.id === selectedCategory)?.name}`}
              {appliedSearch && ` matching “${appliedSearch}”`}
            </p>
            {(appliedSearch || selectedCategory !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  handleClearSearch();
                  setSelectedCategory('all');
                }}
                className="font-semibold text-orange-700 underline hover:text-red-700"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Product Grid or "No matching food found" Empty State */}
          {filteredMenuItems.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-line bg-cream px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-orange-600 shadow-sm">
                <Search className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-ink">No matching food found</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-ink-muted">
                We couldn’t find any dish matching your search. Try searching for Pizza, Burger,
                Biryani, Dosa, Noodles, or Mango Lassi.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClearSearch();
                  setSelectedCategory('all');
                }}
                className="mt-6 inline-flex h-11 items-center rounded-full bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
              >
                Clear Search & Show All
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMenuItems.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  quantityInCart={getItemQuantity(item.id)}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        {/* 6. Today's Special Offers Section */}
        <section id="offers" className="bg-gradient-to-b from-cream to-cream-deep/60 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-red-600">Sample Deals · Demonstration Only</p>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  Today’s Special Offers
                </h2>
              </div>
              <p className="text-xs text-ink-muted">
                Demo codes work inside the shopping cart for exhibition showcase.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SPECIAL_OFFERS.map((offer) => (
                <article
                  key={offer.id}
                  className={`yummy-card-shadow flex flex-col justify-between rounded-3xl bg-gradient-to-br ${offer.gradientClass} p-6 text-white transition-transform duration-200 hover:-translate-y-1`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-white/90">
                      <span>{offer.highlight}</span>
                      <span>Demo Offer</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/90">
                      {offer.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/25 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-white">
                      <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                      {offer.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleTryOffer(offer)}
                      className="h-9 shrink-0 rounded-full bg-white px-4 text-xs font-bold text-ink transition-colors hover:bg-cream"
                    >
                      Try Offer
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Did You Know? Fun Food Facts Section */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-amber-700">Fun Kitchen Knowledge</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Did You Know?
              </h2>
            </div>

            <button
              type="button"
              onClick={handleShowAnotherFact}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-amber-500 px-6 text-sm font-bold text-ink transition-colors hover:bg-amber-400 active:scale-[0.98] sm:self-auto"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Show Another Fact</span>
            </button>
          </div>

          {/* Featured random fact card */}
          <div
            key={factAnimKey}
            className="animate-fact mt-8 grid gap-6 rounded-3xl border border-amber-200 bg-gradient-to-br from-cream via-white to-amber-50 p-6 shadow-sm sm:p-8 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-2">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${currentFact.tintClass}`}
              >
                <FactIcon name={currentFact.iconName} />
              </div>
            </div>
            <div className="md:col-span-10">
              <p className="text-xs font-medium text-ink-muted">
                {currentFact.topic} · Fact <span className="tabular-nums">{factIndex + 1}</span> of{' '}
                <span className="tabular-nums">{FOOD_FACTS.length}</span>
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                {currentFact.title}
              </h3>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-muted">
                {currentFact.fact}
              </p>
            </div>
          </div>

          {/* Supporting grid of 3 colourful mini facts */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {previewFacts.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col rounded-3xl border border-line bg-white p-5"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.tintClass}`}
                  >
                    <FactIcon name={item.iconName} />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted">{item.topic}</p>
                    <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.fact}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 8. Latest Food News (Sample Educational Articles) */}
        <section className="bg-cream py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-orange-700">
                Sample Educational Stories · Not Live News
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Latest Food News
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {FOOD_NEWS.map((article) => (
                <article
                  key={article.id}
                  className="yummy-card-shadow flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <FoodVisual visual={article.visual} alt={article.title} className="h-full w-full" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-ink-muted">
                      {article.category} · {article.dateLabel} · {article.readTime}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink">
                      {article.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {article.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="mt-5 inline-flex h-10 items-center gap-2 self-start rounded-full border border-orange-200 bg-orange-50 px-5 text-sm font-semibold text-orange-700 transition-colors hover:bg-orange-600 hover:text-white"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Read More</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. About Us Section */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 rounded-[2rem] border border-line bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-semibold text-orange-700">About This Project</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                About Us
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink sm:text-lg">
                “YummyGo is a student-created food website designed to help visitors explore
                different food categories, discover delicious dishes and enjoy an easy browsing
                experience.”
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Built especially for our school science and technology exhibition, YummyGo brings
                together clean layout design, colourful food photography, responsive pages, and
                real interactive features without needing any paid services or API keys.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-cream p-4">
                  <p className="font-display text-base font-bold text-ink">Easy Food Discovery</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Search bar and 8 clickable categories help visitors find dishes in seconds.
                  </p>
                </div>
                <div className="rounded-2xl bg-cream p-4">
                  <p className="font-display text-base font-bold text-ink">Interactive Demo Cart</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Live item counts, quantity steppers, demo offer codes, and automatic ₹ totals.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-red-500 to-amber-500 p-8 text-white">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                  <ChefHat className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight">
                  Crafted for a Class 8 Exhibition
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  Every button, filter, food fact, and form on YummyGo runs smoothly in the browser
                  so visitors can test and enjoy the website live.
                </p>
                <div className="mt-6 space-y-2 border-t border-white/25 pt-4 text-sm font-medium">
                  <p>Responsive on mobile, tablet & desktop</p>
                  <p>Clean, accessible colour contrast</p>
                  <p>Zero personal data stored or collected</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Contact Us Section (with JavaScript Validation) */}
        <section id="contact" className="scroll-mt-20 bg-cream py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-sm font-semibold text-red-600">Say Hello</p>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  Contact Us
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Have feedback on our school exhibition project or a favourite dish we should add
                  next? Send a friendly note using this demo form.
                </p>

                <div className="mt-6 space-y-4 text-sm text-ink-muted">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-orange-600 shadow-sm">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>School Exhibition Showcase Booth · Class 8</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>Demo form — messages stay inside this page</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
                  {contactSubmitted ? (
                    <div className="animate-pop-in py-8 text-center">
                      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
                        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-ink">
                        Thank you for your message!
                      </h3>
                      <p className="mx-auto mt-2 max-w-sm text-sm text-ink-muted">
                        Your message passed validation successfully. Since this is a school project
                        demo, no personal information was sent or stored.
                      </p>
                      <button
                        type="button"
                        onClick={() => setContactSubmitted(false)}
                        className="mt-6 inline-flex h-10 items-center rounded-full bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                      >
                        Send Another Note
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-sm font-semibold text-ink"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={contactName}
                          onChange={(event) => {
                            setContactName(event.target.value);
                            if (contactErrors.name) {
                              setContactErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder="Enter your name"
                          aria-invalid={Boolean(contactErrors.name)}
                          className={`h-11 w-full rounded-xl border bg-canvas px-4 text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none ${
                            contactErrors.name
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-line focus:border-orange-500'
                          }`}
                        />
                        {contactErrors.name && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {contactErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-sm font-semibold text-ink"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={contactEmail}
                          onChange={(event) => {
                            setContactEmail(event.target.value);
                            if (contactErrors.email) {
                              setContactErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(contactErrors.email)}
                          className={`h-11 w-full rounded-xl border bg-canvas px-4 text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none ${
                            contactErrors.email
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-line focus:border-orange-500'
                          }`}
                        />
                        {contactErrors.email && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {contactErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-sm font-semibold text-ink"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={contactMessage}
                          onChange={(event) => {
                            setContactMessage(event.target.value);
                            if (contactErrors.message) {
                              setContactErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          placeholder="Share your favourite food or feedback..."
                          aria-invalid={Boolean(contactErrors.message)}
                          className={`w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none ${
                            contactErrors.message
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-line focus:border-orange-500'
                          }`}
                        />
                        {contactErrors.message && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {contactErrors.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="submit"
                          className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-orange-600 to-red-600 px-8 text-sm font-bold text-white shadow-sm transition-transform hover:brightness-105 active:scale-[0.98]"
                        >
                          Submit
                        </button>
                        <p className="text-xs text-ink-muted">
                          Demo only — no personal information is sent or stored.
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <a href="#home" className="inline-flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-white">
                  <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-xl font-extrabold tracking-tight text-white">
                  Yummy<span className="text-amber-400">Go</span>
                </span>
              </a>
              <p className="mt-2 text-sm text-cream/75">Good Food, Good Mood!</p>
            </div>

            <nav aria-label="Footer links" className="flex flex-wrap gap-6 text-sm font-medium text-cream/85">
              <a href="#home" className="transition-colors hover:text-amber-400">
                Home
              </a>
              <a href="#about" className="transition-colors hover:text-amber-400">
                About Us
              </a>
              <a href="#contact" className="transition-colors hover:text-amber-400">
                Contact Us
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Instagram (demo icon)"
                onClick={() => showToast('Social icons are for exhibition demo only')}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-orange-600 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="YouTube (demo icon)"
                onClick={() => showToast('Social icons are for exhibition demo only')}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-red-600 hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Share YummyGo (demo icon)"
                onClick={() => showToast('Thanks for visiting YummyGo!')}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-amber-500 hover:text-ink"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-white/15 pt-6 text-center text-xs text-cream/70 sm:flex sm:items-center sm:justify-between sm:text-left">
            <p>© 2026 YummyGo. All rights reserved.</p>
            <p className="mt-2 sm:mt-0">Student-created food website · Demonstration project</p>
          </div>
        </div>
      </footer>

      {/* Interactive Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        entries={cart}
        appliedOffer={appliedOffer}
        onApplyOfferCode={handleApplyOfferCode}
        onClearOffer={() => setAppliedOffer(null)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* News Article Reader Modal */}
      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />

      {/* Brief Feedback Toast */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop-in fixed bottom-5 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          {toastText}
        </div>
      )}
    </div>
  );
}
