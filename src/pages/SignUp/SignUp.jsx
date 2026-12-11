import "./signUp.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { IoIosInformationCircle } from "react-icons/io";
import ProgressBar from "./../../components/ProgessBar/ProgressBar";
import logo from "./../../assets/img/logo.uniq.png";
import image from "./../../assets/img/img-connexion.png";

const SignUp = () => {
  // -------------- Les states ------------------
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dataPolicy, setDataPolicy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Le bouton n'est actif que si tous les champs sont remplis ET la case cochée.
  // Boolean(...) transforme le résultat en true ou false.
  const submit = Boolean(
    firstName.trim() &&
    lastName.trim() &&
    phone.trim() &&
    email.trim() &&
    password &&
    dataPolicy,
  );

  // empêche le rechargement de la page
  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage("");
    // Pour l'instant on vérifie seulement que le formulaire fonctionne.

    console.log({ firstName, lastName, phone, email });
    // La suite : api.post("/auth/signup", ...) (prochaine étape)
  };

  return (
    <main className="signup">
      {/* ----- En-tête : logo et titre ----- */}
      <header className="signup-header">
        <img src={logo} alt="Logo Tiime" />
        <h1>Tiime inscription</h1>
      </header>

      {/* ----- Barre de progression (statique pour l'instant : 10 %) ----- */}
      <ProgressBar value={10} label="Commençons par les bases ..." />

      {/* ----- Titre de la page ----- */}
      <div className="signup-title">
        <img src={image} alt="" />
        <h2>Création de votre compte</h2>
      </div>

      {/* Le formulaire enveloppe la carte ET le bouton du bas */}
      <form className="signup-form" onSubmit={handleSubmit}>
        <section className="signup-card">
          <h3>Vos informations de connexion</h3>

          {/* Les cinq champs*/}
          <div className="signup-fields">
            <div className="field">
              <label htmlFor="lastName">Nom *</label>
              <input
                type="text"
                id="lastName"
                value={lastName}
                placeholder="Saisir votre nom"
                autoComplete="family-name"
                onChange={(event) => setLastName(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="firstName">Prénom *</label>
              <input
                type="text"
                id="firstName"
                value={firstName}
                placeholder="Saisir votre prénom"
                autoComplete="given-name"
                onChange={(event) => setFirstName(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="phone">Téléphone *</label>
              <input
                type="tel"
                id="phone"
                value={phone}
                placeholder="Saisir votre n° de téléphone"
                autoComplete="tel"
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                value={email}
                placeholder="Saisir votre E-mail"
                autoComplete="email"
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="password">Mot de passe *</label>
              <input
                type="password"
                id="password"
                value={password}
                placeholder="Saisir un mot de passe"
                autoComplete="new-password"
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
          </div>

          {/* ----- Rappel des règles du mot de passe ----- */}
          <p className="signup-info">
            <IoIosInformationCircle />
            <span>
              Le mot de passe doit contenir 8 caractères minimum, incluant au
              moins une minuscule, une majuscule et un chiffre.
            </span>
          </p>

          {/* ----- Consentement : le label enveloppe la case, un clic sur le texte coche ----- */}
          <label className="signup-consent">
            <input
              type="checkbox"
              checked={dataPolicy}
              onChange={(event) => setDataPolicy(event.target.checked)}
            />
            <span>
              J'ai lu et accepte les <a href="#">CGS</a> et la{" "}
              <a href="#">politique de données personnelles</a> de Tiime
            </span>
          </label>
        </section>

        {/* Message d'erreur (affiché seulement s'il y en a un) */}
        {errorMessage && <p className="signup-error">{errorMessage}</p>}

        <p className="signup-login">
          J'ai déjà un compte, <Link to="/login">je me connecte</Link>
        </p>

        {/* ----- Barre fixe en bas avec le bouton ----- */}
        <footer className="signup-footer">
          <button type="submit" disabled={!submit}>
            Créer un compte
          </button>
        </footer>
      </form>
    </main>
  );
};

export default SignUp;
