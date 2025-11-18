import { useEffect, useState } from 'react';

export function HomePage() {
  const [watchCount, setWatchCount] = useState(0);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    fetch('http://localhost:3000/smartwatches')
      .then(res => res.json())
      .then(data => setWatchCount(data.length))
      .catch(console.log);

    // Felhasználók például statikus tömb (később backendről)
    setUserCount(3);
  }, []);

  return (
    <div className="text-center">
      <h1>Kezdőlap</h1>
      <p>Összes okosóra: <strong>{watchCount}</strong></p>
      <p>Összes felhasználó: <strong>{userCount}</strong></p>
    </div>
  );
}
