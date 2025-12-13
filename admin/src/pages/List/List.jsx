import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
const List = () => {

  //url
  const url = "http://localhost:4000";

  // create a one state variable for store list of food data
  const [list, setList] = useState([])

  // CREATE FUNCTION TO GET DATA FROM DATABASE AND STORE
  const fetchList = async () => {

    const response = await axios.get(`${url}/api/food/list`)
    console.log(response.data)
    
    if (response.data.success) {

      //set data in list state
      setList(response.data.data)

    } else {
      toast.error("Error")
    }
  }


  //remove food from list and database 
  const removeFood =  async (foodId) => {

    const response = await axios.post(`${url}/api/food/remove` , {id:[foodId]})
    await fetchList()
    
    if(response.data.success){
      toast.success(response.data.message)
    }else{
      toast.error("Error")
    }
  }

  //check data is fetch/get or not in list state
  useEffect(() => {
    fetchList()

  }, [])


  return (
    

    <div className="list mt-12 ml-16 w-[1060px]">

  {/* Header */}
  <div className="food-list">
    <p className="font-bold text-black text-xl">All Food List</p>

    <div className="grid grid-cols-5 mt-4 text-gray-700 font-semibold px-4">
      <p>Image</p>
      <p>Name</p>
      <p>Category</p>
      <p>Price</p>
      <p>Action</p>
    </div>

    <hr className="mt-2 border-gray-400" />
  </div>

  {/* Food Items */}
  {list.map((item, index) => (
    <div
      key={index}
      className="grid grid-cols-5 items-center gap-4 border border-gray-300 px-4 py-2 mt-2 rounded-md"
    >
      <img
        className="w-14 h-14 object-cover rounded-md border"
        src={`${url}/images/` + item.image}
        alt=""
      />

      <p className="text-gray-800">{item.name}</p>

      <p className="text-gray-600">{item.category}</p>

      <p className="font-medium">${item.price}</p>

      <p
        className="cursor-pointer text-red-600 font-bold hover:text-red-800"
        onClick={() => removeFood(item._id)}
      >
        X
      </p>
    </div>
  ))}

</div>

  )
}

export default List