import React from 'react';
import styles from './GrievanceCard.module.css';

const CATEGORY_ICONS = {
  Academic: '📚',
  Hostel: '🏠',
  Transport: '🚌',
  Other: '📌',
};

export default function GrievanceCard({ grievance, onEdit, onDelete }) {
  const { _id, title, description, category, status, date, createdAt } = grievance;
  const displayDate = new Date(date || createdAt).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.category}>
          {CATEGORY_ICONS[category]} {category}
        </span>
        <span className={`${styles.status} ${styles[status?.toLowerCase()]}`}>
          {status}
        </span>
      </div>

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{description}</p>

      <div className={styles.footer}>
        <span className={styles.date}>📅 {displayDate}</span>
        <div className={styles.actions}>
          <button className={styles.editBtn} onClick={() => onEdit(grievance)}>Edit</button>
          <button className={styles.deleteBtn} onClick={() => onDelete(_id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}
