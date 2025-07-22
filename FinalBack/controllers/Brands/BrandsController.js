const Brands = require("../../Schema/BrandsSchema/BrandSchema.js");

const getProductBrandsController = async (_, res) => {
    const brands = await Brands.find().lean();
    res.status(200).json({ data: brands, message: 'Fetched successfully' });
  };
  
  const createProductBrandsController = async (req, res) => {
    const {  imageUrl } = req.body;     if ( !imageUrl) {
      return res.status(400).json({ message: '  imageUrl are required' });
    }
    try {
        const newBrand = new Brands({     imageUrl,
        });
    
        await newBrand.save();
        res.status(201).json(newBrand);
      } catch (error) {
        res.status(500).json({ newBrand: 'Server error', error });
      }
  };
  
  const updateBrandsController = async (req, res) => {
    const { id } = req.params;
    const { name, imageUrl } = req.body;
    try {
      const brand = await Brands.findByIdAndUpdate(
        id,
        { ...(name && { name }), ...(imageUrl && { imageUrl }) },
        { new: true, runValidators: true }
      );
      if (!brand) return res.status(404).json({ message: 'Brand not found' });
      res.status(200).json({ data: brand, message: 'Updated' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  };
  

const deleteBrandsController = async (req, res) => {
  const { id } = req.params;
  const deleteBrands = await Brands.findByIdAndDelete(id);
  if (deleteBrands) {
    return res.status(200).json({
      data: deleteBrands,
      message: "Brands deleted successfully",
    });
  }
  return res.status(404).json({ message: "Brands not found" });
};



module.exports = {
  getProductBrandsController,
  createProductBrandsController,
  deleteBrandsController,
  updateBrandsController,
};
