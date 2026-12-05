import Coin from '../components/Coin';
import LimitSelector from '../components/LimitSelector';
import FilterInput from '../components/FilterInput';
import SortSelector from '../components/SortSelector';
import Spinner from '../components/Spinner';

const HomePage = ({
  coins,
  loading,
  error,
  limit,
  setLimit,
  filter,
  setFilter,
  sortBy,
  setSortBy,
}) => {
  const filteredCoins = coins
    .filter(
      (coin) =>
        coin.name.toLowerCase().includes(filter.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(filter.toLowerCase()),
    )
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case 'market_cap_desc':
          return b.market_cap - a.market_cap;
        case 'market_cap_asc':
          return a.market_cap - b.market_cap;
        case 'price_desc':
          return b.current_price - a.current_price;
        case 'price_asc':
          return a.current_price - b.current_price;
        case 'change_desc':
          return b.price_change_percentage_24h - a.price_change_percentage_24h;
        case 'change_asc':
          return a.price_change_percentage_24h - b.price_change_percentage_24h;
      }
    });

  return (
    <div>
      <h1>🚀 Crypto Dash</h1>
      {loading && <Spinner color='white' size='1000' height='40'/>}

      {error && <div className='error'>{error}</div>}

      <div className='top-controls'>
        <FilterInput
          filter={filter}
          onFilterChange={setFilter}
        />

        <LimitSelector
          limit={limit}
          onLimitChange={setLimit}
        />

        <SortSelector
          onSortChange={setSortBy}
          sortBy={sortBy}
        />
      </div>

      {!loading && !error && (
        <main className='grid'>
          {filteredCoins.length === 0 ? (
            <p>No coins</p>
          ) : (
            filteredCoins.map((coin) => (
              <Coin
                key={coin.id}
                coin={coin}
              />
            ))
          )}
        </main>
      )}
    </div>
  );
};

export default HomePage;
