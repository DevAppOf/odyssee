import { useFetch } from "./hooks/useFetch";
import { API_URL } from "./api/countries";

function App() {
  const { donnees, chargement, erreur } = useFetch(
    //`${API_URL}?limit=10&response_fields=names.common,codes.alpha_3`
  );

  if (chargement) return <p>Chargement…</p>;
  if (erreur) return <p>{erreur}</p>;

  return (
    <ul>
      {donnees.data.objects.map((pays) => (
        <li key={pays.codes.alpha_3}>{pays.names.common}</li>
      ))}
    </ul>
  );
}

export default App;