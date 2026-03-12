import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import api from '../api/axios';
import Header from '../components/Header';
import styles from './ProjectDetail.module.css';

interface Project { 
  id: string; 
  name: string; 
  color: string; 
}

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>(); // Typage de l'ID pour TS
  const navigate = useNavigate();
  const { state: authState, dispatch } = useAuth();
  
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  // CORRECTION BUG 1 : Ajout de 'id' et 'navigate' dans les dépendances
  useEffect(() => {
    if (!id) return;

    api.get(`/projects/${id}`)
      .then(res => setProject(res.data))
      .catch(() => {
        console.error("Projet introuvable");
        navigate('/dashboard');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]); 

  if (loading) return <div className={styles.loading}>Chargement...</div>;
  if (!project) return null;

  return (
    <div className={styles.layout}>
      <Header
        title="TaskFlow"
        onMenuClick={() => navigate('/dashboard')}
        // CORRECTION BUG 2 : Ajout du '?' pour éviter le crash si l'utilisateur est déconnecté
        userName={authState.user?.name} 
        onLogout={() => {
          dispatch({ type: 'LOGOUT' });
          navigate('/login');
        }}
      />
      
      <main className={styles.main}>
        <div className={styles.header}>
          <span 
            className={styles.dot} 
            style={{ background: project.color }} 
          />
          <h2>{project.name}</h2>
        </div>
        <p className={styles.info}>Projet ID: {project.id}</p>
        
        <button 
          className={styles.backBtn} 
          onClick={() => navigate('/dashboard')}
        >
          Retour au Dashboard
        </button>
      </main>
    </div>
  );
}