import React, { useState, useEffect } from 'react';
import './List.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const List = ({ url }) => {
    const [list, setList] = useState([]);
    const navigate = useNavigate();

    const fetchList = async () => {
        const response = await axios.get(`${url}/api/food/list`);
        if (response.data.success) {
            setList(response.data.data);
        } else {
            toast.error("Khalad ayaa ka dhacay soo kicinta liiska");
        }
    }

    const removeFood = async (foodId) => {
        const response = await axios.post(`${url}/api/food/remove`, { id: foodId });
        await fetchList();
        if (response.data.success) {
            toast.success(response.data.message);
        } else {
            toast.error("Error Occurred");
        }
    }

    useEffect(() => {
        fetchList();
    }, []);

    return (
        <div className='list add flex-col'>
            <p>Dhammaan Liiska Cuntooyinka</p>
            <div className="list-table">
                <div className="list-table-format title">
                    <b>Sawirka</b>
                    <b>Magaca</b>
                    <b>Category</b>
                    <b>Qiimaha</b>
                    <b>Action</b>
                </div>
                {list.map((item, index) => {
                    return (
                        <div key={index} className='list-table-format'>
                            <img src={`${url}/images/` + item.image} alt="" />
                            <p>{item.name}</p>
                            <p>{item.category}</p>
                            <p>${item.price}</p>
                            <div className='list-actions'>
                                {/* Marka Edit la riixo, xogta ayaa lala dirayaa */}
                                <b onClick={() => navigate('/add', { state: item })} className='cursor edit-btn'>Edit</b>
                                <b onClick={() => removeFood(item._id)} className='cursor delete-btn'>X</b>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default List;