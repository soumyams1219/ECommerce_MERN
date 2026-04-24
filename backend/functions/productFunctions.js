import productModel from "../schema/productSchema.js";


//product create
export const productCreate = async(req,res)=>{
    try{
        console.log(req.files);
        const imagesPath = req.files.map(file => file.filename);
        //const image = req.file?.filename;
        console.log(imagesPath); 
        await productModel.create({...req.body,productImage:imagesPath,sellerId:req.userId});
        res.status(201).json({ message: "Product created successfully", success: true });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};
//product get 
/*export const getProducts = async(req,res)=>{
    try{
        const fetchProducts = await productModel.find().populate("sellerId");
        res.status(200).json({ data: fetchProducts, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};*/
//product get and search
export const getProducts = async(req,res)=>{
    try{
       const { search="" }  = req.query;
       
        console.log(search);

        if (search.trim()) {
           const searchData = await productModel.find({
      $or: [
        { name: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ],
    });
    res.status(200).json({ data: searchData, success: true });
    }
    else{
       const searchData = await productModel.find({}).populate("sellerId"); 
       res.status(200).json({ data: searchData, success: true });
    }
    
       
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//product by id
export const getProductById = async(req,res)=>{
    try{
        const id = req.params.id;
        const fetchProducts = await productModel.findById(id);
        res.status(200).json({ data: fetchProducts, success: true });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};
//update product
export const updateProduct = async(req,res)=>{
    try{
        const id = req.params.id;
        console.log(req.files);
        const oldImages = JSON.parse(req.body.oldImages || "[]");
        const newImages = req.files?.map(file => file.filename) || [];
        const finalImages = [...oldImages, ...newImages];
        let updateData = {...req.body};
        if (finalImages) {
            updateData.productImage = finalImages;
        }

        await productModel.findByIdAndUpdate(id, updateData);
        res.status(200).json({ message: "Product updated successfully", success: true });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};
//delete product
export const deleteProduct = async(req,res)=>{
    try{
        const id = req.params.id;
        await productModel.findByIdAndDelete(id);
         res.status(200).json({ message: "Product deleted successfully", success: true });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};

//get sellers products
export const getSellerProducts = async(req,res)=>{
    try{
        const fetchSellerProducts = await productModel.find({sellerId:req.userId});
       res.status(200).json({ data: fetchSellerProducts, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
