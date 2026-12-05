import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import HomePage from './pages/home';
import Header from './components/Header';
import AboutPage from './pages/about';
import NotFoundPage from './pages/not-found';
import CoinDetailsPage from './pages/coin-details';

// const API_URL = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=gbp';
const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true); // Convention: true as init value
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState('');
  const [sortBy, setSortBy] = useState('market_cap_desc');

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await fetch(
          `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`,
        );
        if (!res.ok) throw new Error('Failed to fetch market data');
        const data = await res.json();
        setCoins(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();

    // Using fetch API instead of async-await-await:
    // fetch(API_URL2)
    //   .then((res) => {
    //     if (!res.ok) throw new Error('Failed to fetch market data');
    //     return res.json();
    //   })
    //   .then((data) => {
    //     console.log(data);
    //     setCoins(data);
    //     setLoading(false);
    //   })
    //   .catch((error) => {
    //     console.log(error.message);
    //     setLoading(false);
    //   });
  }, [limit]); // Execute at mount

  return (
    <>
      <Header />

      <Routes>
        <Route
          path='/'
          element={
            <HomePage
              coins={coins}
              loading={loading}
              error={error}
              limit={limit}
              setLimit={setLimit}
              filter={filter}
              setFilter={setFilter}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          }
        />

        <Route
          path='/about'
          element={<AboutPage />}
        />

        <Route
          path='/coin/:id'
          element={<CoinDetailsPage />}
        />

        <Route
          path='*'
          element={<NotFoundPage />}
        />
      </Routes>
    </>
  );
};

export default App;
