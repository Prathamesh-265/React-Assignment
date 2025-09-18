import React from "react";
import { Card } from "antd";
import {
  HeartOutlined,
  HeartFilled,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

function UserCard({ user, onLike, onEdit, onDelete }) {
  const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}`;

  
  const iconStyle = {
    fontSize: "16px",   
    marginRight: "8px", 
  };

  const textStyle = {
    display: "flex",
    alignItems: "center",
    margin: "2px 0",   
    fontSize: "14px",  
  };

  return (
    <Card
      hoverable
      cover={
        <img
          src={avatarUrl}
          alt={user.username}
          style={{
            height: "200px",
            objectFit: "contain",
            padding: "20px",
          }}
        />
      }
      actions={[
        user.liked ? (
          <HeartFilled key="like" style={{ color: "red" }} onClick={onLike} />
        ) : (
          <HeartOutlined key="like" onClick={onLike} />
        ),
        <EditOutlined key="edit" onClick={onEdit} />,
        <DeleteOutlined key="delete" onClick={onDelete} />,
      ]}
    >
      <h3 style={{ marginBottom: "10px" }}>{user.name}</h3>

      <p style={textStyle}>
        <span style={iconStyle}>📧</span> {user.email}
      </p>
      <p style={textStyle}>
        <span style={iconStyle}>📞</span> {user.phone}
      </p>
      <p style={textStyle}>
        <span style={iconStyle}>🌐</span> {user.website}
      </p>
      <p style={textStyle}>
        <span style={iconStyle}>🏠</span>
        {user.address.street}, {user.address.suite}, {user.address.city} - {user.address.zipcode}
      </p>
      <p style={textStyle}>
        <span style={iconStyle}>🏢</span> {user.company.name}
      </p>
    </Card>
  );
}

export default UserCard;
