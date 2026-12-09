import "./LoginForm.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

function LoginForm() {
  const navigate = useNavigate();
  // Page demandée avant d'être renvoyé ici (ex. /favoris), sinon l'accueil
  const depuis = useLocation().state?.depuis || "/";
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
      setErreur("Indique ton nom et accepte les conditions.");
      return;
    }
    setErreur("");
    sessionStorage.setItem("user", JSON.stringify({ nom: nom.trim() || email, email }));
    navigate(depuis, { replace: true });
  }

  return (
    <div className="login-page">
      <aside className="login-marque">
        <div className="login-marque-contenu">
          <p className="login-surtitre">
            <span className="login-trait"></span>REJOIGNEZ L'AVENTURE
          </p>
          <h1 className="login-grand-titre">
            Gardez vos <br />
            <em>destinations.</em>
          </h1>
          <p className="login-marque-texte">
            Créez un compte pour enregistrer vos pays favoris et retrouver vos
            idées de voyage partout.
          </p>
        </div>
        <p className="login-copyright">© 2026 ODYSSEE</p>
      </aside>

      <main className="login-zone">
        <div className="login-formulaire">
          <div className="login-onglets">
            <button
              className={mode === "connexion" ? "login-onglet login-actif" : "login-onglet"}
              onClick={() => changerMode("connexion")}
            >
              Connexion
            </button>
            <button
              className={mode === "inscription" ? "login-onglet login-actif" : "login-onglet"}
              onClick={() => changerMode("inscription")}
            >
              Inscription
            </button>
          </div>

          <div className="login-entete">
            <h2 className="login-titre">
              {mode === "connexion" ? (
                <>Bon <em>retour.</em></>
              ) : (
                <>Créez votre <em>compte.</em></>
              )}
            </h2>
            <p className="login-sous-titre">
              {mode === "connexion"
                ? "Connectez-vous pour retrouver vos pays enregistrés."
                : "Rejoignez ODYSEE pour enregistrer vos destinations préférées."}
            </p>
          </div>

          <div className="login-champs">
            {mode === "inscription" && (
              <label className="login-champ-groupe">
                <span className="login-etiquette">Nom complet</span>
                <input
                  className="login-champ"
                  type="text"
                  placeholder="Votre prénom et nom"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                />
              </label>
            )}

            <label className="login-champ-groupe">
              <span className="login-etiquette">E-mail</span>
              <input
                className="login-champ"
                type="email"
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="login-champ-groupe">
              <span className="login-etiquette">Mot de passe</span>
              <input
                className="login-champ"
                type="password"
                placeholder={mode === "connexion" ? "••••••••" : "8 caractères minimum"}
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
              />
            </label>
          </div>

          {mode === "connexion" && (
            <button className="login-oublie">Mot de passe oublié ?</button>
          )}

          {mode === "inscription" && (
            <label className="login-conditions">
              <input
                type="checkbox"
                checked={accepte}
                onChange={(e) => setAccepte(e.target.checked)}
              />
              J'accepte les conditions d'utilisation et la politique de confidentialité.
            </label>
          )}

          {erreur && <p className="login-erreur">{erreur}</p>}

          <button className="login-btn-principal" onClick={valider}>
            {mode === "connexion" ? "Se connecter" : "Créer mon compte"}
          </button>

          <div className="login-separateur">ou</div>

          <button className="login-btn-secondaire">Continuer avec Google</button>

          <p className="login-bascule">
            {mode === "connexion" ? "Pas encore de compte ? " : "Déjà un compte ? "}
            <button
              className="login-lien"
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