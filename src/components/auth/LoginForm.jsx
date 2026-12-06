import "./LoginForm.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("connexion");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [accepte, setAccepte] = useState(false);
  const [erreur, setErreur] = useState("");

  function changerMode(nouveauMode) {
    setMode(nouveauMode);
    setErreur("");
  }

  function valider() {
    if (email === "" || motDePasse === "" || (mode === "inscription" && nom.trim() === "")) {
      setErreur("Remplis tous les champs.");
      return;
    }
    if (mode === "inscription" && !accepte) {
      setErreur("Accepte les conditions d'utilisation pour continuer.");
      return;
    }
    setErreur("");
    localStorage.setItem("user", JSON.stringify({ nom: nom.trim() || email, email }));
    navigate("/");
  }

  return (
    <div className="page">
      <aside className="marque">
        <div className="marque-contenu">
          <p className="surtitre">
            <span className="trait"></span>REJOIGNEZ L'AVENTURE
          </p>
          <h1 className="grand-titre">
            Gardez vos <br />
            <em>destinations.</em>
          </h1>
          <p className="marque-texte">
            Créez un compte pour enregistrer vos pays favoris et retrouver vos
            idées de voyage partout.
          </p>
        </div>
        <p className="copyright">© 2025 ATLAS</p>
      </aside>
      <main className="zone-form">
        <div className="formulaire">
          <div className="onglets">
            <button
              className={mode === "connexion" ? "onglet actif" : "onglet"}
              onClick={() => changerMode("connexion")}
            >
              Connexion
            </button>
            <button
              className={mode === "inscription" ? "onglet actif" : "onglet"}
              onClick={() => changerMode("inscription")}
            >
              Inscription
            </button>
          </div>

          <div className="entete">
            <h2 className="titre">
              {mode === "connexion" ? (
                <>Bon <em>retour.</em></>
              ) : (
                <>Créez votre <em>compte.</em></>
              )}
            </h2>
            <p className="sous-titre">
              {mode === "connexion"
                ? "Connectez-vous pour retrouver vos pays enregistrés."
                : "Rejoignez ATLAS pour enregistrer vos destinations préférées."}
            </p>
          </div>

          <div className="champs">
            {mode === "inscription" && (
              <label className="champ-groupe">
                <span className="etiquette">Nom complet</span>
                <input
                  className="champ"
                  type="text"
                  placeholder="Votre prénom et nom"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                />
              </label>
            )}

            <label className="champ-groupe">
              <span className="etiquette">E-mail</span>
              <input
                className="champ"
                type="email"
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="champ-groupe">
              <span className="etiquette">Mot de passe</span>
              <input
                className="champ"
                type="password"
                placeholder={mode === "connexion" ? "••••••••" : "8 caractères minimum"}
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
              />
            </label>
          </div>

          {mode === "connexion" && (
            <button className="oublie">Mot de passe oublié ?</button>
          )}

          {mode === "inscription" && (
            <label className="conditions">
              <input
                type="checkbox"
                checked={accepte}
                onChange={(e) => setAccepte(e.target.checked)}
              />
              J'accepte les conditions d'utilisation et la politique de confidentialité.
            </label>
          )}

          {erreur && <p className="erreur">{erreur}</p>}

          <button className="btn-principal" onClick={valider}>
            {mode === "connexion" ? "Se connecter" : "Créer mon compte"}
          </button>

          <div className="separateur">ou</div>

          <button className="btn-secondaire">Continuer avec Google</button>

          <p className="bascule">
            {mode === "connexion" ? "Pas encore de compte ? " : "Déjà un compte ? "}
            <button
              className="lien"
              onClick={() => changerMode(mode === "connexion" ? "inscription" : "connexion")}
            >
              {mode === "connexion" ? "S'inscrire" : "Se connecter"}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}

export default LoginForm;