import { useState } from 'react'
import { ProductCategory } from '../../../shared/types'
import type { Product } from '../../../shared/types'

interface ProductFormProps {
    onAddProduct: (newProduct: Omit<Product, 'id'>) => void
}

export default function ProductForm(props: ProductFormProps) {
    const [name, setName] = useState<string>("")
    const [supplier, setSupplier] = useState<string>("")
    const [price, setPrice] = useState<number>(0)
    const [stock, setStock] = useState<number>(0)
    const [category, setCategory] = useState<ProductCategory>()
    const [description, setDescription] = useState<string | undefined>("")

    function handleSubmit(e: React.FormEvent<HTMLFormElement>)  {
        e.preventDefault()

        if (
      !name.trim() ||
      !supplier.trim() ||
      price <= 0 ||
      category === undefined ||
      stock <= 0
    ) {
      alert("Preencha os campos com valores válidos");
      return;
    }

    props.onAddProduct({
      name: name.trim(),
      supplier: supplier.trim(),
      price,
      category,
      stock,
      description: description?.trim() || undefined
    });

    setName("")
    setSupplier("")
    setPrice(0)
    setStock(0)
    setDescription("")
    setCategory(undefined)


    }


    const fieldStyle: React.CSSProperties = {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "14px",
    }

    const labelStyle: React.CSSProperties = {
        color: "#134e4a",
        fontWeight: 600,
        letterSpacing: "0.04em",
        minWidth: "100px",
    }

    const inputStyle: React.CSSProperties = {
        backgroundColor: "#f0fdfa",
        color: "#134e4a",
        border: "1px solid #0d9488",
        borderRadius: "6px",
        padding: "6px 12px",
        outline: "none",
        flex: 1,
    }

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                backgroundColor: "#ccfbf1",
                border: "1px solid #0d9488",
                borderRadius: "10px",
                padding: "24px",
                marginBottom: "28px",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <h2 style={{ margin: "0 0 20px", color: "#115e59", fontSize: "1.1rem", fontWeight: 600, letterSpacing: "0.05em" }}>
                Novo Produto
            </h2>

            <div style={fieldStyle}>
                <label style={labelStyle}>Nome:</label>
                <input style={inputStyle} type="text" value={name} onChange={e => (
                    setName(e.target.value)
                )} />
            </div>

            <div style={fieldStyle}>
                <label style={labelStyle}>Supplier:</label>
                <input style={inputStyle} type="text" value={supplier} onChange={e => (
                    setSupplier(e.target.value)
                )}/>
            </div>

            <div style={fieldStyle}>
                <label style={labelStyle}>Price:</label>
                <input style={inputStyle} type="number" min="0" value={price} onChange={e => (setPrice(Number(e.target.value)))}/>
            </div>

            <div style={fieldStyle}>
                <label style={labelStyle}>Stock:</label>
                <input style={inputStyle} type="number" min="0" value={stock} onChange={e => (setStock(Number(e.target.value)))}/>
            </div>

            <div style={fieldStyle}>
                <label style={labelStyle}>Description:</label>
                <input style={inputStyle} type="text" value={description} onChange={e => (setDescription(e.target.value))}/>
            </div>

            <div style={fieldStyle}>
                <label style={labelStyle}>Category:</label>
                <select style={inputStyle} value={category} onChange={e => setCategory(Number(e.target.value) as ProductCategory)}>
                    <option value="">-- Selecionar categoria --</option>
                    <option value={ProductCategory.Alcoholic}>Alcoholic</option>
                    <option value={ProductCategory.NonAlcoholic}>NonAlcoholic</option>
                    <option value={ProductCategory.Fresh}>Fresh</option>
                    <option value={ProductCategory.Frozen}>Frozen</option>
                    <option value={ProductCategory.Pantry}>Pantry</option>
                    <option value={ProductCategory.PrePreparedMeals}>PrePreparedMeals</option>
                </select>
            </div>

            <button
                type="submit"
                style={{
                    marginTop: "8px",
                    alignSelf: "flex-end",
                    backgroundColor: "#0d9488",
                    color: "#f0fdfa",
                    border: "none",
                    borderRadius: "6px",
                    padding: "8px 24px",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    letterSpacing: "0.04em",
                }}
            >
                Criar
            </button>
        </form>
    )
}