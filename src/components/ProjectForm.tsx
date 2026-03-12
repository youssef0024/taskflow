import React, { useState } from 'react';
import styles from './ProjectForm.module.css';

// Cette interface définit exactement ce que le Dashboard doit envoyer au formulaire
interface ProjectFormProps {
  onSubmit: (name: string, color: string) => void;
  onCancel: () => void;
  submitLabel?: string;
  initialName?: string;
  initialColor?: string;
}

export default function ProjectForm({ 
  onSubmit, 
  onCancel, 
  submitLabel = 'Créer',
  initialName = '',
  initialColor = '#3b82f6' 
}: ProjectFormProps) {
  
  const [name, setName] = useState(initialName);
  const [color, setColor] = useState(initialColor);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // On vérifie que le nom n'est pas vide avant d'envoyer
    if (name.trim()) {
      onSubmit(name, color);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputs}>
        <input
          type="text"
          placeholder="Nom du projet..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
          autoFocus
          required
        />
        
        <div className={styles.colorPicker}>
          <label htmlFor="projectColor">Couleur :</label>
          <input
            id="projectColor"
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className={styles.colorInput}
          />
        </div>
      </div>

      <div className={styles.actions}>
        <button 
          type="button" 
          onClick={onCancel} 
          className={styles.cancelBtn}
        >
          Annuler
        </button>
        <button 
          type="submit" 
          className={styles.submitBtn}
          disabled={!name.trim()}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}