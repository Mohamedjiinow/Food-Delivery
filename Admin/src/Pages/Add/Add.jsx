import React, { useState } from 'react';
import './Add.css';
import { assets } from '../../assets/assets';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';

const Add = ({ url }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const editData = location.state; // Ka soo qabo xogta haddii la soo "Edit" gareeyay

    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: editData ? editData.name : "",
        description: editData ? editData.description : "",
        price: editData ? editData.price : "",
        category: editData ? editData.category : "",
    });

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", Number(data.price));
        formData.append("category", data.category);
        
        if (image) {
            formData.append("image", image);
        }

        let response;
        if (editData) {
            // Habka Update-ka
            formData.append("id", editData._id);
            response = await axios.post(`${url}/api/food/update`, formData);
        } else {
            // Habka Add-ka
            if (!image) return toast.error("Fadlan sawirka soo dooro!");
            response = await axios.post(`${url}/api/food/add`, formData);
        }

        if (response.data.success) {
            setData({ name: "", description: "", price: "", category: "" });
            setImage(false);
            toast.success(response.data.message);
            navigate('/list'); // U dir bogga liiska markuu dhameeyo
        } else {
            toast.error(response.data.message);
        }
    }

    return (
        <div className='add'>
            <form onSubmit={onSubmitHandler} className='flex-col'>
                <h3 className="form-header">{editData ? "update page" : "add page"}</h3>
                
                <div className="add-img-upload flex-col">
                    <p>Upload Image</p>
                    <label htmlFor="image">
                        <img src={image ? URL.createObjectURL(image) : (editData ? `${url}/images/${editData.image}` : assets.upload_area)} alt="" />
                    </label>
                    <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
                </div>

                <div className="add-product-name flex-col">
                    <p>Product Name</p>
                    <input onChange={onChangeHandler} value={data.name} type="text" name="name" placeholder='Type here' required />
                </div>

                <div className="add-product-description flex-col">
                    <p>Product Description</p>
                    <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder='Write content here' required></textarea>
                </div>

                <div className="add-category-price">
                    <div className="add-category flex-col">
                        <p>Product Category</p>
                        <input onChange={onChangeHandler} value={data.category} type="text" name="category" placeholder="Qor category-ga..." required />
                    </div>
                    <div className="add-price flex-col">
                        <p>Product Price</p>
                        <input onChange={onChangeHandler} value={data.price} type="number" name='price' placeholder='$10' required />
                    </div>
                </div>
                
                <button type='submit' className='add-btn'>{editData ? "UPDATE" : "ADD"}</button>
            </form>
        </div>
    )
}

export default Add;