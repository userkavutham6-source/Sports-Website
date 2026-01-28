import { indoorSports, outdoorSports } from "../data/sportsData";

export default function Sports() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Outdoor Sports</h2>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '25px', marginTop: '20px' }}>
        {outdoorSports.map((sport) => (
          <div key={sport.id}>
            <img src={sport.img} alt={sport.name} width="140" height="100" />
            <p>{sport.name}</p>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: '50px' }}>Indoor Sports</h2>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '25px', marginTop: '20px' }}>
        {indoorSports.map((sport) => (
          <div key={sport.id}>
            <img src={sport.img} alt={sport.name} width="140" height="100" />
            <p>{sport.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}