import Button from '@/Components/Inputs/Button'
import { useEffect, useState } from 'react'

// LinkItem describes what a link should contain
interface LinkItem {
  id?: number;
  Title: string;
  URL: string;
  Description: string;
  OptionalTag: string;
}

// Describe what the parent gives this form. 
interface RecordingMethodProps {
  // function for updating a link
  addItem: (item: LinkItem) => void;
  // updating a link
  editItem: (id: number, updateFields: Partial<LinkItem>) => void;
  open: boolean;
  editingItem: LinkItem | null;
  onClose: () => void;
}
 
 // adds https:// if missing, returns null if it isn't a web address
  const cleanUrl = (value: string) => {
   const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    try {
      const { hostname } = new window.URL(withProtocol);  // window.URL, because you already have a state variable called URL
      return hostname.includes('.') || hostname === 'localhost' ? withProtocol : null;
  } catch {
    return null;
  }
};

// Recieve the props from the parent
function RecordingMethod ({ addItem, editItem, open, editingItem, onClose }: RecordingMethodProps) {
  // remember what the user types into each input
   const [Title, setTitle] = useState("")
   const [URL, setUrl] = useState("")
   const [Description, setDescription] = useState("")
   const [OptionalTag, setOptionaltag] = useState("")
   const [error, setError] = useState("");

   // Prepare the inputs when the form or selected link changes
    useEffect(() => {
      // clear the previous error
      setError("");
      
      if (open && editingItem) {
        // Editing: fill the inputs with the saved details
        setTitle(editingItem.Title);
        setUrl(editingItem.URL);
        setDescription(editingItem.Description);
        setOptionaltag(editingItem.OptionalTag);
      } 
        else {
          // Adding or closing
          setTitle('');
          setUrl('');
          setDescription('');
          setOptionaltag('');
        }
      }, [open, editingItem]);
      
      // Display nothing when the form is closed
    if (!open) return null;

    // run when the user submits the form
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      // Collect the details and remove spaces at the ends
    const itemData = {
      Title: Title.trim(),
      URL: URL.trim(),
      Description: Description.trim(),
      OptionalTag: OptionalTag.trim()
    };

    // stop saving if a required field is empty
    if (!itemData.Title || !itemData.URL || !itemData.Description) {
      setError("Please enter Title, URL and description.");
      return;
    }

    const validUrl = cleanUrl(itemData.URL);
     if (!validUrl) {
      setError("Please enter a valid URL, like google.com");
      return;
    }

    setError("");
    const finalData = { ...itemData, URL: validUrl };

    if (editingItem) {
    if (editingItem.id === undefined) return;
    editItem(editingItem.id, finalData);
   } else {
     addItem(finalData);
   }
    onClose();
    };

  return (
   <>
      {/* clicking outside the form closes it */}
      <div className='modalOverlay' onClick={onClose}>
        <form className={'formCard'} onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()}>
          <div className="cardInner">
            <span className="punchRow"><span></span><span></span><span></span><span></span></span>

            <div className="cardHead">
              {/* Change the heading to match the action */}
              <h2>{editingItem ? "Edit link" : "Add link"}</h2>
              {/* Show the last three characters of the ID */}
              {editingItem?.id && <span className="index-no">№ {String(editingItem.id).slice(-3)}</span>}
            </div>
             
             {/* Title input */}
            <div className={'formGroup'}>
               <label htmlFor="Title">Title</label>
               <input id="Title" type='text' placeholder='Provide Title' value={Title} onChange={(e) => setTitle(e.target.value)} />
           </div>

             {/* Website address input */}
           <div className={'formGroup'}>
             <label htmlFor="URL">URL</label>
             <input id="URL" type='text' placeholder='Provide a Link (URL)' value={URL} onChange={(e) => setUrl(e.target.value)} />
           </div>
  
           {/* Description input */}
           <div className={'formGroup'}>
            <label htmlFor="Description">Description</label>
            <input id="Description" type='text' placeholder='Provide a Description' value={Description} onChange={(e) => setDescription(e.target.value)} />
           </div>
            
             {/* Optional tags input */}
           <div className={'formGroup'}>
            <label htmlFor="OptionalTag">Optional Tag</label>
            <input id="OptionalTag" type='text' placeholder='Optional Tags' value={OptionalTag} onChange={(e) => setOptionaltag(e.target.value)} />
           </div>
            
            {/* Show the message only when an error exists */}
             {error && ( <p role="alert" className="formError"> {error} </p> )}

            <div className={'btnGroup'}>
              {/* Close without submitting */}
              <Button btnText="Cancel" className="cancelBtn" onClick={onClose} />
              <Button type="submit" className="saveBtn" btnText={editingItem ? "Save changes" : "Save link"} />
            </div>
          </div>

      </form>
      </div>
   </>
  )
}

export default RecordingMethod