import { useEffect, useState } from 'react';
import { getJson, whole } from './api';

// The counties in one state, from GET /states/<state_code>/counties.
// Give it key={stateCode}, so choosing another state starts it afresh.
export default function Counties({ stateCode, stateName, onClose }) {
  const [counties, setCounties] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let current = true; // ignore a late answer for a state left behind
    getJson(`/states/${encodeURIComponent(stateCode)}/counties`)
      .then((data) => {
        if (current) {
          setCounties(data['Counties:'][stateCode] ?? {});
        }
      })
      .catch((err) => {
        if (current) {
          setError(err.message);
        }
      });
    return () => {
      current = false;
    };
  }, [stateCode]);

  let body;
  if (error) {
    body = <p>Could not load counties: {error}</p>;
  } else if (counties == null) {
    body = <p>Loading counties...</p>;
  } else if (Object.keys(counties).length === 0) {
    body = <p>No counties are loaded for {stateName} yet.</p>;
  } else {
    const names = Object.keys(counties).sort();
    body = (
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Population</th>
            <th>Area (sq mi)</th>
            <th>Metro Area</th>
          </tr>
        </thead>
        <tbody>
          {names.map((name) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{whole(counties[name].population)}</td>
              <td>{whole(counties[name].area)}</td>
              <td>{counties[name].metro_area}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <section className="counties">
      <h2>
        Counties in {stateName}{' '}
        <button type="button" onClick={onClose}>Close</button>
      </h2>
      {body}
    </section>
  );
}
