import { useState, useEffect } from 'react'; // Import useState and useEffect
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea"; // Import Textarea

interface ProductFormProps {
    initialData?: any; // Optional: for editing existing products
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        // Add other product fields as needed (e.g., category, images, sizes)
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData); // Populate form with initial data for editing
        } else {
            setFormData({ // Reset form for adding
                name: '',
                description: '',
                price: '',
                stock: '',
            });
        }
    }, [initialData]); // Run this effect when initialData changes

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [id]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Basic validation (you'll want more robust validation)
        if (!formData.name || !formData.price || !formData.stock) {
            alert("Please fill in required fields.");
            return;
        }
        onSubmit(formData);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{initialData ? "Edit Product" : "Add Product"}</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit}> {/* Wrap with form element */}
                    <div className="grid gap-4">
                        <div>
                            <Label htmlFor="name">Product Name</Label>
                            <Input id="name" placeholder="Enter product name" value={formData.name} onChange={handleChange} required /> {/* Add value, onChange, and required */}
                        </div>
                        <div>
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" placeholder="Enter product description" value={formData.description} onChange={handleChange} /> {/* Use Textarea */}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="price">Price</Label>
                                <Input id="price" type="number" placeholder="Enter price" value={formData.price} onChange={handleChange} required /> {/* Add type="number", value, onChange, and required */}
                            </div>
                            <div>
                                <Label htmlFor="stock">Stock</Label>
                                <Input id="stock" type="number" placeholder="Enter stock quantity" value={formData.stock} onChange={handleChange} required /> {/* Add type="number", value, onChange, and required */}
                            </div>
                        </div>
                        {/* Add more input fields here for other product details */}
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button> {/* Add type="button" */}
                            <Button type="submit">Save</Button> {/* Add type="submit" */}
                        </div>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

export default ProductForm;
