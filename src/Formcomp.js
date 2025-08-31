import { useState } from "react"

function Formcomp(){
    const [mylist,setmylist] = useState(["Tomato","Potato","Orange"])
    const[item,setitem] = useState("")
    function handleItem(event){
        setitem(event.target.value)
    }
    function handleAdd(){
        setmylist([...mylist,item])
        setitem("")
    }
    return(<>
    <input type="text" placeholder="Enter the shopping items..." value={item} onChange={handleItem}/>
    <button onClick={handleAdd}>Add</button>
    <ul>
        {
            mylist.map(function(items){
                return<li>{items}</li>
            })
        }
    </ul>
    </>)
}
export default Formcomp