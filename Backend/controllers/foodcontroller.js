import foodmodel from "../models/foodmodel.js";
 import fs from 'fs';

const addFood = async (req, res) => {
    console.log(req.file); // sax ah

    if (!req.file) {
        return res.json({ success: false, message: "Image is required" });
    }

    let image_filename = req.file.filename;

    const food = new foodmodel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image:image_filename
    });

    try {
        await food.save(); // lowercase 'save'
        res.json({ success: true, message: "Food Added" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error Occurred" });
    }
};

//All food List

const listFood=async(req,res)=>{

try {
    const foods= await foodmodel.find({});
    res.json({success:true, data:foods})
} catch (error) {
    console.log(error)
    res.json({success:false, message:"error"})
}
}

//remove item

const removeFood= async(req,res)=>{
try {
    const food= await foodmodel.findById(req.body.id);
    fs.unlink(`uploads/${food.image}`,()=>{})

    await foodmodel.findByIdAndDelete(req.body.id);
    res.json({success:true, message:"food is removed"})
} catch (error) {
    console.log(error)
    res.json({success:false,message:"error"})
}
}

// update food item
const updateFood = async (req, res) => {
    try {
        const foodId = req.body.id;
        const food = await foodmodel.findById(foodId);

        if (!food) {
            return res.json({ success: false, message: "Cuntadan lama helin" });
        }

        // 1. Haddii sawir cusub la soo geliyay
        if (req.file) {
            // Tirtir sawirkii hore ee ku jiray galka uploads
            fs.unlink(`uploads/${food.image}`, (err) => {
                if (err) console.log("Sawirkii hore lama tirtirin:", err);
            });
            // Ku beddel magaca sawirka cusub
            food.image = req.file.filename;
        }

        // 2. Cusboonaysii xogta kale
        food.name = req.body.name || food.name;
        food.description = req.body.description || food.description;
        food.price = req.body.price || food.price;
        food.category = req.body.category || food.category;

        await food.save();
        res.json({ success: true, message: "Cuntada waa la cusboonaysiiyay" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error ayaa dhacay xilli la update-gareynayay" });
    }
};


export { addFood, listFood, removeFood, updateFood};
