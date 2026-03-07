import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { plants } from '@/data/plants';
import PlantCard from '@/components/PlantCard';
import { Search, SlidersHorizontal, X, Sprout } from 'lucide-react';

const Plants = () => {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { key: 'all', label: t('plants.all') },
    { key: 'fruit', label: t('plants.fruit') },
    { key: 'flower', label: t('plants.flower') },
    { key: 'plantation', label: t('plants.plantation') },
    { key: 'garden', label: t('plants.garden') },
  ];

  const filtered = useMemo(() => {
    let result = plants;
    if (category !== 'all') result = result.filter(p => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) || p.nameKn.includes(q)
      );
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [search, category, sort, priceRange]);

  const activeFilterCount = (category !== 'all' ? 1 : 0) + (priceRange[0] > 0 || priceRange[1] < 2000 ? 1 : 0) + (sort !== 'default' ? 1 : 0);

  const clearFilters = () => {
    setCategory('all');
    setSort('default');
    setPriceRange([0, 2000]);
    setSearch('');
  };

  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">{t('plants.badge')}</span>
          <h1 className="text-3xl md:text-4xl font-display mt-2">{t('plants.title')}</h1>
        </div>

        {/* Search & Filter Toggle */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t('plants.search')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-sm"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-colors shadow-sm ${showFilters ? 'bg-primary text-primary-foreground border-primary' : 'border-border bg-card hover:bg-muted'}`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {t('plants.filters')}
            {activeFilterCount > 0 && (
              <span className="bg-accent text-accent-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{activeFilterCount}</span>
            )}
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="bg-card border border-border rounded-2xl p-6 mb-6 shadow-sm animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm">{t('plants.filterOptions')}</h3>
              <button onClick={clearFilters} className="text-xs text-primary hover:underline flex items-center gap-1">
                <X className="h-3 w-3" /> {t('plants.clearAll')}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Sort */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">{t('plants.sortBy')}</label>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="default">{t('plants.sortDefault')}</option>
                  <option value="low">{t('plants.sortLowHigh')}</option>
                  <option value="high">{t('plants.sortHighLow')}</option>
                  <option value="name">{t('plants.sortName')}</option>
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">{t('plants.priceRange')}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    max={priceRange[1]}
                    value={priceRange[0]}
                    onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="₹ Min"
                  />
                  <span className="text-muted-foreground text-sm">–</span>
                  <input
                    type="number"
                    min={priceRange[0]}
                    max={2000}
                    value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="₹ Max"
                  />
                </div>
              </div>

              {/* Results count */}
              <div className="flex items-end">
                <p className="text-sm text-muted-foreground">
                  {t('plants.showing')} <span className="font-semibold text-foreground">{filtered.length}</span> {t('plants.plantsFound')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                category === cat.key
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                  : 'bg-card border border-border text-muted-foreground hover:border-primary/30 hover:text-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Sprout className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">{t('plants.noResults')}</p>
            <button onClick={clearFilters} className="mt-4 text-primary hover:underline text-sm font-medium">{t('plants.clearAll')}</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(plant => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Plants;
