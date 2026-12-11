import { useEffect, useState } from 'react';
import Counties from './Counties';
import { getJson, whole } from './api';

// Latitude and longitude, rounded to 2 decimals, e.g. 63.59:
const coord = (n) => (n ?? 0).toFixed(2);

export default function States() {
  const [states, setStates] = useState(null);
  const [error, setError] = useState(null);
  // The state whose counties are shown, or null for none:
  const [chosen, setChosen] = useState(null);

  useEffect(() => {
    getJson('/states')
      .then((data) => setStates(data['States:']))
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <p>Could not load states: {error}</p>;
  }
  if (states == null) {
    return <p>Loading states...</p>;
  }

  const rows = Object.values(states).sort((a, b) =>
    a.state_code.localeCompare(b.state_code),
  );

  return (
    <>
      <p>Click a state's name to see its counties.</p>
      {chosen && (
        <Counties key={chosen.state_code}
                  stateCode={chosen.state_code}
                  stateName={chosen.name}
                  onClose={() => setChosen(null)} />
      )}
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Capital</th>
            <th>Population</th>
            <th>Area (sq mi)</th>
            <th>Latitude</th>
            <th>Longitude</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((st) => (
            <tr key={st.state_code}
                className={st.state_code === chosen?.state_code
                  ? 'chosen' : undefined}>
              <td>{st.state_code}</td>
              <td>
                <button type="button" className="link"
                        onClick={() => setChosen(st)}>
                  {st.name}
                </button>
              </td>
              <td>{st.capital}</td>
              <td>{whole(st.population)}</td>
              <td>{whole(st.area)}</td>
              <td>{coord(st.latitude)}</td>
              <td>{coord(st.longitude)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
