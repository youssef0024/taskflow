import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import api from '../../api/axios'; // Assurez-vous que ce chemin est correct
import styles from './Login.module.css';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, dispatch } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Détermine où rediriger l'utilisateur après la connexion
  const from = (location.state as any)?.from || '/dashboard';

  // --- CORRECTION DU BUG ---
  useEffect(() => {
    // On ne redirige que si l'utilisateur est connecté ET qu'il n'est pas déjà sur la destination
    if (state.user && location.pathname !== from) {
      navigate(from, { replace: true });
    }
  }, [state.user, navigate, from, location.pathname]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    dispatch({ type: 'LOGIN_START' });

    try {
      // Utilisation de l'instance API (Axios)
      const { data: users } = await api.get(`/users?email=${email}`);

      if (users.length === 0 || users[0].password !== password) {
        dispatch({ 
          type: 'LOGIN_FAILURE', 
          payload: 'Email ou mot de passe incorrect' 
        });
        return;
      }

      // Extraction de l'utilisateur sans le mot de passe
      const { password: _, ...user } = users[0];
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      
    } catch (error) {
      dispatch({ 
        type: 'LOGIN_FAILURE', 
        payload: 'Erreur de connexion au serveur' 
      });
    }
  }

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.title}>TaskFlow</h1>
        <p className={styles.subtitle}>Connectez-vous pour continuer</p>

        {state.error && <div className={styles.error}>{state.error}</div>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
          required
        />
        
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
          required
        />

        <button
          type="submit"
          className={styles.button}
          disabled={state.loading}
        >
          {state.loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
}
