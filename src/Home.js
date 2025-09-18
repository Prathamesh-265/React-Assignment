import React, { useEffect, useState } from "react";
import { Row, Col, Spin, message } from "antd";
import UserCard from "./UserCard";
import UserModal from "./UserModal";

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      })
      .then((data) => {
      
        const normalized = data.map((u) => ({
          ...u,
          liked: false,
          address: u.address || {
            street: "",
            suite: "",
            city: "",
            zipcode: "",
          },
          company: u.company || { name: "" },
        }));
        setUsers(normalized);
        setLoading(false);
      })
      .catch(() => {
        message.error("Failed to load users");
        setLoading(false);
      });
  }, []);

  // toggle like
  const handleLike = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, liked: !u.liked } : u))
    );
  };

  // delete user
  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  // update user
  const handleUpdate = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  if (loading) {
    return <Spin size="large" style={{ display: "block", margin: "50px auto" }} />;
  }

  return (
    <>
      <Row gutter={[16, 16]}>
        {users.map((user) => (
          <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
            <UserCard
              user={user}
              onLike={() => handleLike(user.id)}
              onEdit={() => setSelectedUser(user)}
              onDelete={() => handleDelete(user.id)}
            />
          </Col>
        ))}
      </Row>
      <UserModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
        onSave={handleUpdate}
      />
    </>
  );
}

export default Home;
