import React, { useState, useEffect } from "react";
import "../styles/Crud.css";

const Crud = () => {
    const [data, setData] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("Insert"); 
    const [formData, setFormData] = useState({ id: "", name: "", email: "" });
    const [currentId, setCurrentId] = useState(null);

    useEffect(() => {
        fetch("http://localhost:3030/users")
            .then((response) => response.json())
            .then((data) => setData(data))
            .catch((err) => console.error("Error fetching data:", err));
    }, []);

    const openModal = (mode, id = null) => {
        setModalMode(mode);
        setIsModalOpen(true);
        if (mode === "Update" || mode === "Read") {
            const selectedRow = data.find((item) => item.id === id);
            setFormData({ ...selectedRow });
            setCurrentId(id);
        } else {
            setFormData({ id: "", email: "" ,password:""});
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setFormData({ id: "", email: "" ,password:" "});
        setCurrentId(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = () => {
        if (modalMode === "Insert") {
            fetch("http://localhost:3030/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password, 
                }),
            })
                .then((response) => response.json())
                .then((newUser) => {
                    setData([...data, newUser]); 
                })
                .catch((err) => console.error("Error adding data:", err));
        } else if (modalMode === "Update") {
            fetch(`http://localhost:3030/users/${currentId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password, 
                }),
            })
                .then((response) => response.json())
                .then(() => {
                    setData(
                        data.map((item) =>
                            item.id === currentId ? { ...formData } : item
                        )
                    );
                })
                .catch((err) => console.error("Error updating data:", err));
        }
        closeModal();
    };

    const handleDelete = (id) => {
        fetch(`http://localhost:3030/users/${id}`, {
            method: "DELETE",
        })
            .then(() => {
                setData(data.filter((item) => item.id !== id)); 
            })
            .catch((err) => console.error("Error deleting data:", err));
    };

    return (
        <div className="container">
            <button className="insert-button" onClick={() => openModal("Insert")}>
                Insert
            </button>

            {isModalOpen && (
                <div className="modal">
                    <div className="modal-content">
                        <h3>{modalMode} Data</h3>
                        {(modalMode === "Insert" || modalMode === "Update") && (
                            <form>
                               
                                <div>
                                    <label>Email:</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div>
                                    <label>Password:</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </form>
                        )}
                        {modalMode === "Read" && (
                            <div>
                               
                                <p>
                                    <strong>Email:</strong> {formData.email}
                                </p>
                                <p>
                                    <strong>Password:</strong> {formData.password}
                                </p>
                            </div>
                        )}
                        <div>
                            <button className="close-btn" onClick={closeModal}>
                                Close
                            </button>
                            {(modalMode === "Insert" || modalMode === "Update") && (
                                <button onClick={handleSubmit}>Submit</button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        
                        <th>Email</th>
                        <th>password</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            
                            <td>{item.email}</td>
                            <td>{item.password}</td>
                            <td className="actions">
                                <button className="read-btn" onClick={() => openModal("Read", item.id)}>Read</button>
                                <button className="update-btn" onClick={() => openModal("Update", item.id)}>Update</button>
                                <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Crud;
