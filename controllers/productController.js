const fs= require('fs');
const path= require('path');

const productFilePath=path.join(__dirname, '../products.json')
exports.createProduct=(req,res)=>{
const {productId,productName,description,stock} = req.body;

  if(productId === undefined || !productName || !description|| stock === undefined){
       return res.status(400).json("All fields are required");
    }
const data=fs.readFileSync(productFilePath, "utf-8");
const product= JSON.parse(data);

const newProduct={
    productId,
    productName,
    description,
    stock
}
product.push(newProduct);

fs.writeFileSync(productFilePath,JSON.stringify(product,null,2));
   
    res.status(201).json("product added");

}

exports.getProduct=(req,res)=>{
  
const productFilePath=path.join(__dirname, '../products.json')
const data=fs.readFileSync(productFilePath, "utf-8");
const product= JSON.parse(data);
res.json(product)
}

exports.updateProductById=(req,res)=>{
    const productFilePath=path.join(__dirname, '../products.json')
const data=fs.readFileSync(productFilePath, "utf-8");
const product= JSON.parse(data);

const productFound=product.find((p)=> p.productId === Number(req.params.id));
if(!productFound){
    return res.status(404).json('products not found');
}
const {productId,productName,description,stock} = req.body;
if(productId !== undefined){
    productFound.productId=productId;
}
if(productName){
    productFound.productName=productName;
}
if(description){
    productFound.description=description
}
if(stock){
    productFound.stock=stock
}
 fs.writeFileSync(productFilePath, JSON.stringify(product, null, 2));
res.json({message:"product updated successfully"})
}

exports.deleteProductById=(req,res)=>{
const productFilePath=path.join(__dirname, '../products.json')
const data=fs.readFileSync(productFilePath, "utf-8");
const product= JSON.parse(data);

const index = product.findIndex((p)=> String(p.productId) === String(req.params.id))
if(index === -1){
    return res.status(404).json('products not found');
}
product.splice(index,1);
fs.writeFileSync(productFilePath, JSON.stringify(product, null, 2));
res.json({message:"product deleted"})

}