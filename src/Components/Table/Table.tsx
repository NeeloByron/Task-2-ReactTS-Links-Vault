import React from 'react'
import styles from '@/Components/Table/Table.module.css'
import Button from '../Inputs/Button'

// Link - Describe the information
interface LinkItem {
  id?: number;
  Title: string;
  URL: string;
  Description: string;
  OptionalTag: string;
}

// Describe what the parent must give this table
type TableProps = {
  items: LinkItem[];
  deleteItem: (id: number) => void;
  onEditClick: (item: LinkItem) => void;
};

const toHref = (url: string) => /^https?:\/\//i.test(url) ? url : `https://${url}`; // "google.com" becomes "https://google.com"  
// Receive the links and functions from the parent 
export const Table: React.FC<TableProps> = ({ items, deleteItem, onEditClick }) => {
  const handleDelete = (item: LinkItem) => {
    if (item.id !== undefined && window.confirm(`Delete "${item.Title}"?`)) {
      deleteItem(item.id);
    }
  };
  
  return (
    <>
      <table className={styles.mainTable}>
        <thead>
         <tr>
            <th>Title</th>
            <th>Link (URL)</th>
            <th>Description</th>
            <th>Tags</th>
            <th>Actions</th>
           </tr>
          </thead>

          {/* the saved links */}
          <tbody>
          {/* Create one row for each link */}
          {items.map((item) => (
            <tr key={item.id}>
              {/* shows clickable website address/URL */}
              <td data-label="Title">{item.Title}</td>
              <td data-label="Link">
                <a href={toHref(item.URL)} target="_blank" rel="noreferrer" >
                  {item.URL}
                </a>
              </td>

              {/* Shows the description */}
              <td data-label="Description">{item.Description}</td>

              {/* Shows the tags */}
              <td data-label="Tags">
                <div className={styles.tags}>
                  {item.OptionalTag.split(',').map((tag) => tag.trim()).filter(Boolean).map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </td>

              {/* Shows the action button */}
               <td data-label="Actions">
                <div className={styles.actions}>
                  <Button btnText="Edit" className={styles.editBtn} onClick={() => onEditClick(item)} />
                  <Button btnText="Delete" className={styles.deleteBtn} onClick={() => handleDelete(item)} />
                </div>
               </td>
              </tr>
             ))}
           </tbody>
       </table>
     </>
  )
}

export default Table