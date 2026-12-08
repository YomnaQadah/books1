
import { useEffect, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
function App() {
  const [books, setBooks] = useState(() => {
    try {
      const result = localStorage.getItem("books")
      return result !== null ? JSON.parse(result) : []
    } catch (error) {
      return []
    }
  })
  //
  const [form, setForm] = useState({
    id: null,
    title: "",
    price: "",
    image: ""
  })
  //
  const [isEditing, setIsEditing] = useState(false)
  //
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books))
  }, [books])
  //
  const clearAll = () => {
    if (!window.confirm("delete all books ?")) return
    localStorage.removeItem("books")
    setBooks([])
  }
  //
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  //
  const handleImage = (e) => {
    const file = e.target.files[0]
    if(!file) return
    if(file.size>2*1024*1024){
      alert("image is too large !!")
      return
    }
    const reader = new FileReader()
    reader.onloadend=()=>{
      setForm({...form,image:reader.result})
    }
    reader.readAsDataURL(file)
  }
  //
  const handleSave = () => {
 if(!form.title||!form.author){
  alert("title and author are required !")
  return
 }
 if(isEditing){
  setBooks(books.map((b)=>b.id==form.id?form:b))
  setIsEditing(false)
 }
 else{
  setBooks([...books,{...form,id:Date.now()}])
 }
 resetForm()
   }
   const resetForm = ()=>{
    setForm({
      id:null,
      title:"",
      author:"",
      price:"",
      image:""
    })
   }
//
   const handleEdit=(b)=>{
    setForm(b)
    setIsEditing(true)
   }
   //
   const handleDelete=(id)=>{
    setBooks( books.filter((b)=>b.id!==id))
   }
  return (
    <>
      <h1 className='text-center'>Book Store CRUD</h1>

      <div
      className=' d-flex justify-content-end m-3'
      >
        <button
        onClick={clearAll}
        className='btn btn-danger
        '>Clear All</button>
      </div>
      
      <form className='d-flex m-4 gap-3'>
        <input type="text" placeholder='title'
          name='title' value={form.title}
          onChange={handleChange}
          className='form-control' />

        <input type="text" placeholder='author'
          name='author' value={form.author}
          onChange={handleChange}
          className='form-control' />

        <input type="number" placeholder='price'
          name='price' value={form.price}
          onChange={handleChange}
          className='form-control' />

        <input type="file"
          name='image' 
          onChange={handleImage}
          className='form-control' />

        <button type='button'
          className='btn btn-primary'
          onClick={handleSave}
        >Add</button>
      </form>
{/* list */}
<div className='d-flex gap-2'>
{books.length ==0 && (<h1>no books yet</h1>)}
{books.map((b)=>
<div 
  style={{width:300}}
  className="card shadow m-3 rounded" key={b.id}>
<img
 src={b.image} alt="" 
 style={{height:250,objectFit:"contain",borderTopRightRadius:5,borderTopLeftRadius:5}}
 />
 <div className='m-2 '>
  <p>{b.title}</p>
  <p>Author:{b.author}</p>
  <p>Price:${b.price}</p>
 </div>
 <div className=' d-flex m-2 gap-4'>
  <button
  className='btn btn-warning ms-2' onClick={()=>handleEdit(b)}>
    Edit</button>
  <button
  className='btn btn-danger ' onClick={()=>handleDelete(b.id)}
  >Delete</button>
 </div>
</div>
)}


</div>

    </>
  )
}

export default App
