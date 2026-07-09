import { useEffect, useState, useRef } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';


function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)
  const inputRef = useRef(null);

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])

  const saveToLocalStorage = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setShowFinished(!showFinished)
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id ===id)
    setTodo(t[0].todo)
    if (inputRef.current) {
      inputRef.current.innerHTML = t[0].todo;
    }
    let newTodos = todos.filter(item =>{
        return item.id !== id;
      });
      setTodos(newTodos)
      saveToLocalStorage()
  }

  const handleDelete = (e, id) => {
      let newTodos = todos.filter(item =>{
        return item.id !== id;
      });
      setTodos(newTodos)
      saveToLocalStorage()
  }

  const handleAdd = () => {
    setTodos([...todos, {id: uuidv4(), todo, isCompleted: false, isBold: false }])
    setTodo("")
    if (inputRef.current) {
      inputRef.current.innerHTML = "";
    }
    saveToLocalStorage()
  }

  const handleBold = (e, id) => {
    let index = todos.findIndex(item =>{
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isBold = !newTodos[index].isBold;
    setTodos(newTodos)
    saveToLocalStorage()
  }

  const handleChange = (e) => {
    setTodo(e.currentTarget.innerHTML)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item =>{
      return item.id === id;
    })
      let newTodos = [...todos];
      newTodos[index].isCompleted = !newTodos[index].isCompleted;
      setTodos(newTodos)
      saveToLocalStorage()
  }
  

  return (
    <>
   <Navbar/>
    <div className="container mx-auto my-5 rounded-xl p-5 bg-yellow-100 min-h-[80vh] md:w-[35%]">
      <h1 className='font-bold text-center text-3xl'>Task Buddy - Manage your todos at one place</h1>
      <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className='text-2xl font-bold '>Add a Task</h2>
          <div className="flex items-center gap-3">
            <button
              onMouseDown={(e) => {
                e.preventDefault(); // Prevents input from losing focus
                document.execCommand("bold", false, null);
              }}
              className="bg-gray-300 hover:bg-gray-400 p-2 font-bold text-black rounded-md"
              title="Bold selected text"
            >
             Bold
            </button>
            <div
              ref={inputRef}
              onInput={handleChange}
              contentEditable
              className="w-1/2 bg-white px-3 py-2 rounded-md min-h-[40px] border outline-none"
              style={{ emptyCells: 'show' }}
            ></div>
            <button onClick={handleAdd} className='bg-yellow-300 hover:bg-yellow-500 p-3 py-1 text-sm font-bold text-black rounded-md mx-6'>Save</button>
          </div>
      </div>
      <input className='my-4' id='show' onChange={toggleFinished} type="checkbox" checked={showFinished}/> 
      <label className='mx-2' htmlFor="show">Show Finished</label> 
      <div className='h-[1px] bg-black opacity-15 w-[90%] mx-auto my-2'></div>
      <h2 className='text-2xl font-bold'>Your Tasks</h2>
      <div className="todos">
        {todos.length === 0 && <div className='text-center text-gray-500'>No tasks to display</div>}
        {todos.map(item =>{


         return (showFinished || !item.isCompleted) && <div key={item.id} className={"todo flex my-3 justify-between"}>
          <div className='flex gap-5'>
            <input name = {item.id} onChange= {handleCheckbox} type="checkbox" checked = {item.isCompleted} id="" />
            <div 
              className={`${item.isCompleted?"line-through":""} ${item.isBold?"font-bold":""}`}
              dangerouslySetInnerHTML={{ __html: item.todo }}
            ></div>
            </div>
            <div className="buttons flex h-full">
              <button onClick={ (e) => handleEdit(e, item.id) } className='bg-yellow-300 hover:bg-yellow-500 p-3 py-1 text-sm font-bold text-black rounded-md mx-1'>Edit</button>
              <button onClick={ (e) => handleDelete(e, item.id) } className='bg-yellow-300 hover:bg-yellow-500 p-3 py-1 text-sm font-bold text-black rounded-md mx-1'>Delete</button>
              <button onClick={ (e) => handleBold(e, item.id) } className='bg-yellow-300 hover:bg-yellow-500 p-3 py-1 text-sm font-bold text-black rounded-md mx-1'>Bold</button>
            </div>

          </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
