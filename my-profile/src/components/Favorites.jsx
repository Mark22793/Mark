function Favorites({ color, sport, food, subject, motto, children }) {
  return (
    <section className="card">
      <h2>Favorites & Motto</h2>
      <p>Favorite Color: {color}</p>
      <p>Favorite Sport: {sport}</p>
      <p>Favorite Food: {food}</p>
      <p>Favorite Subject: {subject}</p>
      <p>Motto: "{motto}"</p>

      <h3>Favorite Artists</h3>
      {children}
    </section>
  );
}
export default Favorites;